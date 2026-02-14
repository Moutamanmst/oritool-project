
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const parentSlug = 'grains';
        const childrenSlugs = ['wheat', 'corn', 'barley', 'soybeans'];

        // 1. Get Parent
        const parent = await prisma.category.findUnique({
            where: { slug: parentSlug }
        });

        if (!parent) {
            console.error(`Parent '${parentSlug}' not found.`);
            return;
        }

        console.log(`Parent: ${parent.name_en} (${parent.id})`);

        // 2. Iterate Children
        for (const slug of childrenSlugs) {
            const child = await prisma.category.findUnique({
                where: { slug },
                include: { products: true }
            });

            if (!child) {
                console.log(`Child '${slug}' not found, skipping.`);
                continue;
            }

            console.log(`Processing Child '${child.name_en}'...`);

            // 3. Move Products
            if (child.products.length > 0) {
                await prisma.product.updateMany({
                    where: { categoryId: child.id },
                    data: { categoryId: parent.id }
                });
                console.log(`  Moved ${child.products.length} products to ${parent.name_en}.`);
            }

            // 4. Delete Child Category
            await prisma.category.delete({
                where: { id: child.id }
            });
            console.log(`  Deleted category '${child.name_en}'.`);
        }

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
