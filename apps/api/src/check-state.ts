
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                _count: { select: { products: true } }
            }
        });

        console.log('--- Category Status ---');
        categories.forEach(c => {
            console.log(`[${c.name_en}] Slug: ${c.slug} | Products: ${c._count.products} | Image: ${c.image ? 'YES' : 'NO'}`);
        });

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
