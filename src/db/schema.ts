import { pgTable, serial, text } from "drizzle-orm/pg-core";
export const personal = pgTable("personal", {
  id: serial().primaryKey(),
  owner: text().notNull(),
  name: text().notNull(),
  category: text().notNull(),
  prompt: text().notNull(),
});
