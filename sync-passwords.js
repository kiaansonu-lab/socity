const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

async function main() {
  const pass = '12345678'
  const hash = await bcrypt.hash(pass, 10)
  
  const testUsers = [
    'guard@society.com',
    'test4@gmail.com',
    'superadmin@society.com'
  ]

  for(const email of testUsers) {
     const res = await prisma.user.updateMany({
        where: { email: email },
        data: { password: hash }
     })
     console.log(`Updated password to '${pass}' for ${email}. Matches: ${res.count}`)
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect())
