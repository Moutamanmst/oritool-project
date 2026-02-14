
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const categories = await prisma.category.findMany({
        where: {
            OR: [
                { name_en: { contains: 'Flour', mode: 'insensitive' } },
                { slug: { contains: 'flour', mode: 'insensitive' } }
            ]
        }
    });

    console.log('Found Flour Categories:');
    categories.forEach(c => console.log(` - ${c.name_en}: slug='${c.slug}', id=${c.id}`));
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
