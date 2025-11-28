const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  // 创建用户
  const user = await prisma.user.create({
    data: {
      name: 'Alice',
      email: 'alice@example.com',
      posts: {
        create: {
          title: 'Hello World',
          content: 'This is my first post!',
          published: true,
        },
      },
      profile: {
        create: {
          bio: 'I love coding',
        },
      },
    },
    include: {
      posts: true,
      profile: true,
    },
  })
  console.log('Created user:', user)

  // 查询所有用户
  const users = await prisma.user.findMany({
    include: {
      posts: true,
      profile: true,
    },
  })

  console.log('All users:')
  console.dir(users, { depth: null })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })