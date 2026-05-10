import { NextResponse } from "next/server";

const AGENT_BASE =
  process.env.KATSHER_AGENT_BASE_URL ?? "http://127.0.0.1:3100";
const AGENT_KEY = process.env.KATSHER_AGENT_KEY ?? "cmo-2";

type Body = {
  prompt?: string;
  types?: string[];
  images?: string[];
};

export async function POST(request: Request) {
  let body: Body = {};
  try {
    body = (await request.json()) as Body;
  } catch {
    // empty body is fine
  }

  try {
    const upstreamUrl = `${AGENT_BASE}/api/agents/${encodeURIComponent(AGENT_KEY)}/latest`;
    const res = await fetch(upstreamUrl, { cache: "no-store" });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream returned ${res.status}` },
        { status: 502 },
      );
    }

    const data = (await res.json()) as {
      agent?: { id?: string; name?: string; key?: string };
      issue?: string | null;
      content?: string | null;
      image?: string | null;
      video?: string | null;
    };

    return NextResponse.json({
      agent: data.agent ?? null,
      issue: data.issue ?? null,
      content: data.content ?? null,
      image: data.image ?? null,
      video: data.video ?? null,
      demo: false,
      sent: {
        prompt: body.prompt ?? "",
        types: body.types ?? [],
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
