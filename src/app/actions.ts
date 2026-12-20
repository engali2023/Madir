"use server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { personal } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { library, cats, Item } from "./catalog";
export async function save(name: string, category: string, prompt: string) {
  if (
    !/^\/[a-z0-9_-]{1,40}$/i.test(name) ||
    !cats.slice(1).includes(category) ||
    !prompt.trim() ||
    prompt.length > 4000
  )
    throw Error();
  const jar = await cookies();
  const owner = jar.get("library-id")?.value || crypto.randomUUID();
  jar.set("library-id", owner, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 31536000,
  });
  await db.insert(personal).values({ name, owner, category, prompt });
}
export async function remove(id: number) {
  const owner = (await cookies()).get("library-id")?.value;
  if (owner)
    await db
      .delete(personal)
      .where(and(eq(personal.owner, owner), eq(personal.id, id)));
}
const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/[\u064b-\u065f]/g, "");
export async function search(
  q = "",
  category = 0,
  kind = 0,
  sort = 0,
  offset = 0,
  favorites?: string[],
) {
  const owner = (await cookies()).get("library-id")?.value;
  const mine: Item[] = owner
    ? (
        await db
          .select()
          .from(personal)
          .where(eq(personal.owner, owner))
          .orderBy(desc(personal.id))
      ).map(({ id, name, category, prompt }) => ({
        id,
        name,
        category,
        prompt,
        desc: prompt.slice(0, 100),
      }))
    : [];
  const term = clean(q.trim());
  const set = favorites && new Set(favorites);
  const rows = [...mine, ...library].filter(
    (i) =>
      (!set || set.has(i.id ? "#" + i.id : i.name)) &&
      (!category || i.category === cats[category]) &&
      (!kind || kind === (i.id ? 3 : i.source ? 1 : 2)) &&
      (!term ||
        clean(
          i.name + " " + i.desc + " " + i.category + " " + (i.source || ""),
        ).includes(term)),
  );
  if (sort === 1) rows.sort((a, b) => a.name.localeCompare(b.name, "en"));
  else if (sort === 2) rows.reverse();
  else if (term)
    rows.sort(
      (a, b) =>
        Number(
          clean(b.name).replace(/^\//, "").startsWith(term.replace(/^\//, "")),
        ) -
        Number(
          clean(a.name).replace(/^\//, "").startsWith(term.replace(/^\//, "")),
        ),
    );
  return { total: rows.length, items: rows.slice(offset, offset + 24) };
}
