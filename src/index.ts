import { eq } from "drizzle-orm";
import { db } from "./db/index";
import { usersTable } from "./db/schema/users";

const main = async () => {
  const result = await db
    .insert(usersTable)
    .values({
      name: "John Doe",
      age: 30,
      email: "john.doe@example.com",
      phone: "123-456-7890",
    })
    .returning();
  console.log("Created user:", result[0]);

  await db.$client.end();
};

main();
