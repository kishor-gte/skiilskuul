import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const password = process.env.SUPER_ADMIN_PASSWORD || 'Admin@2026!';
  const passwordHash = await argon2.hash(password);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@skiilskuul.edu' },
    update: {
      passwordHash,
      status: 'ACTIVE',
    },
    create: {
      email: 'admin@skiilskuul.edu',
      passwordHash,
      status: 'ACTIVE',
    },
  });

  console.log(`Seeded Super Admin user: ${admin.email} (id: ${admin.id})`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
