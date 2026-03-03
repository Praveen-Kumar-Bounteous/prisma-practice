import { prisma } from "./lib/prisma.js";

async function main() {
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: "alice@prisma.io",
        name: "Alice",
        posts: {
          create: [
            {
              title: "Alice First Post",
              content: "This is Alice's first post",
              published: true,
            },
            {
              title: "Alice Draft Post",
              content: "This is a draft",
              published: false,
            },
          ],
        },
      },
    }),

    prisma.user.create({
      data: {
        email: "bob@prisma.io",
        name: "Bob",
        posts: {
          create: [
            {
              title: "Bob Intro",
              content: "Hello, I am Bob",
              published: true,
            },
          ],
        },
      },
    }),

    prisma.user.create({
      data: {
        email: "charlie@prisma.io",
        name: "Charlie",
        posts: {
          create: [
            {
              title: "Charlie's Thoughts",
              content: "Random thoughts here",
              published: false,
            },
            {
              title: "Charlie's Published Post",
              content: "Finally publishing this",
              published: true,
            },
          ],
        },
      },
    }),
  ]);

  console.log("Created Users with Posts:");
  console.log(JSON.stringify(users, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });