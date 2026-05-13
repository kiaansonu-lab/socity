const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

async function main() {
  const pass = 'guard123'
  const hash = await bcrypt.hash(pass, 10)
  
  const res = await prisma.user.updateMany({
    where: { email: 'guard@society.com' },
    data: { password: hash }
  })
  console.log(`✅ Password successfully updated to '${pass}' in DB for guard@society.com! Matches: ${res.count}`)
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect())
