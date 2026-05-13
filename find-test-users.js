const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const roles = ['VENDOR', 'GUARD', 'SUPER_ADMIN']
  const guards = await prisma.user.findMany({
    where: { role: 'GUARD' }
  })
  guards.forEach(g => {
    console.log(`Guard Email: ${g.email} | ID: ${g.id} | Status: ${g.status} | SocietyID: ${g.societyId}`)
  })
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect())
