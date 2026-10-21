// One-time MailerLite setup for the citizenship quiz. Idempotent.
//   npm run mailerlite:setup        (reads MAILERLITE_API_KEY from .env.local)
// Creates the "Citizenship quiz" group and the custom fields the lead
// action writes, then prints the group ID to put in MAILERLITE_GROUP_ID.
const API = "https://connect.mailerlite.com/api";
const GROUP_NAME = process.env.MAILERLITE_GROUP_NAME || "Citizenship quiz";
const FIELDS = [
  ["quiz_src", "text"],
  ["quiz_score", "number"],
  ["quiz_band", "text"],
  ["offer_code", "text"],
  ["offer_url", "text"],
];

const key = process.env.MAILERLITE_API_KEY;
if (!key) {
  console.error("MAILERLITE_API_KEY is not set. Add it to .env.local first.");
  process.exit(1);
}

async function api(path, init = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(init.headers ?? {}),
    },
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  if (!res.ok) throw new Error(`${init.method ?? "GET"} ${path} → ${res.status} ${text}`);
  return json;
}

// Fields
const existing = await api("/fields?limit=100");
const byKey = new Map(existing.data.map((f) => [f.key, f]));
for (const [name, type] of FIELDS) {
  if (byKey.has(name)) {
    console.log(`field ${name}: exists (${byKey.get(name).type})`);
    continue;
  }
  const created = await api("/fields", { method: "POST", body: JSON.stringify({ name, type }) });
  console.log(`field ${name}: created as key "${created.data.key}"`);
  if (created.data.key !== name) {
    console.warn(`  ! key differs from "${name}"; lib/mailerlite.ts expects "${name}"`);
  }
}

// Group
const groups = await api(`/groups?filter[name]=${encodeURIComponent(GROUP_NAME)}`);
let group = groups.data.find((g) => g.name === GROUP_NAME);
if (group) {
  console.log(`group "${GROUP_NAME}": exists, id ${group.id}`);
} else {
  group = (await api("/groups", { method: "POST", body: JSON.stringify({ name: GROUP_NAME }) })).data;
  console.log(`group "${GROUP_NAME}": created, id ${group.id}`);
}

console.log(`\nSet this in .env.local and in the Vercel project env:\nMAILERLITE_GROUP_ID=${group.id}`);
