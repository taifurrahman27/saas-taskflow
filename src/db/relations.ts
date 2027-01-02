import { defineRelations } from "drizzle-orm";
import { usersTable } from "./schema/users";
import { profilesTable } from "./schema/profile";
import { todosTable } from "./schema/todos";
import { tagsTable } from "./schema/tags";
import { todoTagsTable } from "./schema/todoTags";

export const relations = defineRelations(
  {
    users: usersTable,
    profiles: profilesTable,
    todos: todosTable,
    tags: tagsTable,
    todoTags: todoTagsTable,
  },
  (r) => ({
    users: {
      profile: r.one.profiles({ from: r.users.id, to: r.profiles.userId }),
    },

    profiles: {
      user: r.one.users({
        from: r.profiles.userId,
        to: r.users.id,
        optional: false,
      }),
    },
  }),
);
