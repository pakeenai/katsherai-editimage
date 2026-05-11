import { NextResponse } from "next/server";

export const maxDuration = 300;

const AGENT_BASE =
  process.env.KATSHER_AGENT_BASE_URL ?? "http://127.0.0.1:3100";
const AGENT_KEY = process.env.KATSHER_AGENT_KEY ?? "cmo-2";

const POLL_INTERVAL_MS = 2000;
const POLL_TIMEOUT_MS = 180_000;
const DONE_STATUSES = new Set(["done", "completed", "closed"]);

type Body = {
  prompt?: string;
  types?: string[];
  images?: string[];
};

type Issue = {
  id: string;
  identifier?: string;
  status?: string;
  title?: string;
  description?: string;
  agent?: { id?: string; name?: string; key?: string };
};

type Comment = {
  id: string;
  body?: string;
  authorAgentId?: string | null;
  authorUserId?: string | null;
  createdAt?: string;
};

type WorkProduct = {
  id: string;
  kind?: string;
  mimeType?: string;
  url?: string;
  filePath?: string;
  content?: string;
};

type Attachment = {
  id: string;
  url?: string;
  mimeType?: string;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractFirstImageUrl(text: string): string | null {
  if (!text) return null;
  // markdown ![alt](url)
  const md = text.match(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/);
  if (md) return md[1];
  // bare image URL
  const bare = text.match(
    /https?:\/\/[^\s)\]]+\.(?:png|jpe?g|gif|webp|svg)(?:\?[^\s)]*)?/i,
  );
  if (bare) return bare[0];
  return null;
}

export async function POST(request: Request) {
  let body: Body = {};
  try {
    body = (await request.json()) as Body;
  } catch {
    // empty body is fine
  }

  const createEndpoint = `${AGENT_BASE}/api/agents/${encodeURIComponent(AGENT_KEY)}/latest`;
  const prompt = (body.prompt ?? "").trim();
  const types = body.types ?? [];

  try {
    // 1. Create a new issue assigned to the agent.
    const createRes = await fetch(createEndpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        prompt: prompt || "(empty)",
        types,
      }),
    });

    if (!createRes.ok) {
      return NextResponse.json(
        {
          error: `Upstream POST returned ${createRes.status}`,
          detail: await safeText(createRes),
        },
        { status: 502 },
      );
    }

    const created = (await createRes.json()) as Issue;
    const issueId = created.id;
    const agentInfo = created.agent ?? null;

    // 2. Poll the issue endpoint until status reaches "done".
    const started = Date.now();
    let lastIssue: Issue | null = null;
    while (Date.now() - started < POLL_TIMEOUT_MS) {
      await sleep(POLL_INTERVAL_MS);
      const issueRes = await fetch(
        `${AGENT_BASE}/api/issues/${issueId}`,
        { cache: "no-store" },
      );
      if (!issueRes.ok) continue;
      const issue = (await issueRes.json()) as Issue;
      lastIssue = issue;
      if (issue.status && DONE_STATUSES.has(issue.status)) {
        const harvest = await harvestOutput(issueId);
        return NextResponse.json({
          status: "done",
          issueId,
          issueIdentifier: issue.identifier ?? null,
          agent: agentInfo,
          content: harvest.content,
          image: harvest.image,
          video: harvest.video,
          demo: false,
          sent: {
            prompt,
            types,
            imageCount: body.images?.length ?? 0,
          },
        });
      }
    }

    return NextResponse.json({
      status: "pending",
      issueId,
      issueIdentifier: lastIssue?.identifier ?? null,
      issueStatus: lastIssue?.status ?? null,
      agent: agentInfo,
      content: null,
      image: null,
      video: null,
      demo: false,
      timeoutMs: POLL_TIMEOUT_MS,
      sent: {
        prompt,
        types,
        imageCount: body.images?.length ?? 0,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to reach agent service.",
      },
      { status: 502 },
    );
  }
}

async function harvestOutput(issueId: string): Promise<{
  content: string | null;
  image: string | null;
  video: string | null;
}> {
  let content: string | null = null;
  let image: string | null = null;
  let video: string | null = null;

  // a) work-products
  try {
    const res = await fetch(
      `${AGENT_BASE}/api/issues/${issueId}/work-products`,
      { cache: "no-store" },
    );
    if (res.ok) {
      const products = (await res.json()) as WorkProduct[];
      for (const p of products) {
        const url = p.url ?? p.filePath ?? null;
        const mime = (p.mimeType ?? "").toLowerCase();
        if (!image && url && mime.startsWith("image/")) image = url;
        if (!video && url && mime.startsWith("video/")) video = url;
        if (!content && p.content) content = p.content;
      }
    }
  } catch {}

  // b) attachments
  if (!image) {
    try {
      const res = await fetch(
        `${AGENT_BASE}/api/issues/${issueId}/attachments`,
        { cache: "no-store" },
      );
      if (res.ok) {
        const atts = (await res.json()) as Attachment[];
        for (const a of atts) {
          const mime = (a.mimeType ?? "").toLowerCase();
          if (!image && a.url && mime.startsWith("image/")) image = a.url;
          if (!video && a.url && mime.startsWith("video/")) video = a.url;
        }
      }
    } catch {}
  }

  // c) comments — agent posts text content and may embed image URLs
  try {
    const res = await fetch(
      `${AGENT_BASE}/api/issues/${issueId}/comments`,
      { cache: "no-store" },
    );
    if (res.ok) {
      const comments = (await res.json()) as Comment[];
      // Pick the latest agent-authored comment as the caption.
      const agentComments = comments
        .filter((c) => c.authorAgentId)
        .sort((a, b) =>
          (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
        );
      const top = agentComments[0];
      if (!content && top?.body) content = top.body;
      if (!image) {
        for (const c of agentComments) {
          const found = extractFirstImageUrl(c.body ?? "");
          if (found) {
            image = found;
            break;
          }
        }
      }
    }
  } catch {}

  return { content, image, video };
}

async function safeText(res: Response) {
  try {
    return await res.text();
  } catch {
    return null;
  }
}
