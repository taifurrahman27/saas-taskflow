import {integer, pgTable, varchar} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id :integer(),
    name: varchar( { length: 255 }),
    age: varchar( { length: 255 }),
    email: varchar( { length: 255 }),
});

