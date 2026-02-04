import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: adminPassword,
      name: 'Admin User',
      email: 'admin@example.com',
      isActive: true,
    },
  });

  console.log('Created admin user:', admin.username);

  // Create test users
  const testPassword = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.upsert({
    where: { username: 'john' },
    update: {},
    create: {
      username: 'john',
      password: testPassword,
      name: 'John Doe',
      email: 'john@example.com',
      isActive: true,
    },
  });

  const user2 = await prisma.user.upsert({
    where: { username: 'jane' },
    update: {},
    create: {
      username: 'jane',
      password: testPassword,
      name: 'Jane Smith',
      email: 'jane@example.com',
      isActive: true,
    },
  });

  console.log('Created test users:', user1.username, user2.username);

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
