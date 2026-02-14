
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const products = await prisma.product.findMany({
            include: { category: true }
        });

        console.log('--- Current Products ---');
        products.forEach(p => {
            console.log(`[${p.id}] Name: ${p.name_en} / ${p.name_uk} | Cat: ${p.category?.slug}`);
        });

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
