import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' || process.env.DATABASE_URL?.includes('render.com') 
    ? { rejectUnauthorized: false } 
    : undefined
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding dummy user...');
  const DUMMY_USER_ID = 'd1b764cb-58a4-47ed-87cb-1555df6d0b57';
  // Note: For real apps, we use bcrypt. Here we just put a dummy hash for the seed user.
  // password123 hashed with bcrypt round 10
  const dummyPasswordHash = '$2b$10$EP6Yh/uA/lHpx7gq0w/4uOXyGkEw7xHhHhO4Fw0/tG3Z3H1W/3F3K';
  
  await prisma.user.upsert({
    where: { id: DUMMY_USER_ID },
    update: {
      email: 'test@littlesteps.com',
      password_hash: dummyPasswordHash,
    },
    create: { 
      id: DUMMY_USER_ID,
      email: 'test@littlesteps.com',
      password_hash: dummyPasswordHash,
    },
  });

  console.log('Seeding milestone definitions...');

  const definitions = [
    { code: 'FIRST_SMILE', title: 'First Smile', order: 10 },
    { code: 'FIRST_ROLLOVER', title: 'First Rollover', order: 20 },
    { code: 'FIRST_CRAWL', title: 'First Crawl', order: 30 },
    { code: 'FIRST_TOOTH', title: 'First Tooth', order: 40 },
    { code: 'FIRST_STEP', title: 'First Step', order: 50 },
    { code: 'FIRST_WORD', title: 'First Word', order: 60 },
    { code: 'FIRST_BIRTHDAY', title: 'First Birthday', order: 70 },
  ];

  for (const def of definitions) {
    await prisma.milestoneDefinition.upsert({
      where: {
        journey_type_code: {
          journey_type: 'CHILD',
          code: def.code,
        },
      },
      update: {
        default_title: def.title,
        sort_order: def.order,
      },
      create: {
        journey_type: 'CHILD',
        code: def.code,
        default_title: def.title,
        sort_order: def.order,
      },
    });
  }

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
