import db from "#db/client";
import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

async function seed() {
  await db.connect();

  const user = await createUser({
    username: "demoUser",
    password: "password123",
  });

  await createTask({
    title: "Finish backend",
    done: false,
    user_id: user.id,
  });

  await createTask({
    title: "Test routes",
    done: false,
    user_id: user.id,
  });

  await createTask({
    title: "Write README",
    done: true,
    user_id: user.id,
  });

  console.log("🌱 Database seeded.");
  await db.end();
}

seed();
