export type MockUser = { email: string; password: string };

export const MOCK_USERS: MockUser[] = [
  { email: "admin@gmail.com", password: "admin" },
];

export function findMockUser(email: string, password: string) {
  const e = email.trim().toLowerCase();
  const p = password.trim();
  return MOCK_USERS.find((u) => u.email === e && u.password === p);
}
