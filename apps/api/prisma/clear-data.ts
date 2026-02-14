
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Clearing ALL products and categories...');
    await prisma.product.deleteMany({});
    await prisma.category.deleteMany({});
    console.log('Cleared.');
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(async () => { await prisma.$disconnect(); });
