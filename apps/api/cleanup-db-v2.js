
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const mapping = {
        'oils': 'oil',
        'farm': 'farming-products',
        'flour-groats': 'grocery'
    };

    for (const [oldSlug, newSlug] of Object.entries(mapping)) {
        const oldCat = await prisma.category.findUnique({ where: { slug: oldSlug } });
        const newCat = await prisma.category.findUnique({ where: { slug: newSlug } });

        if (oldCat && newCat) {
            console.log(`Moving products from ${oldSlug} to ${newSlug}...`);
            const updateResult = await prisma.product.updateMany({
                where: { categoryId: oldCat.id },
                data: { categoryId: newCat.id }
            });
            console.log(`Moved ${updateResult.count} products.`);

            // Also verify if there are subcategories linked?
            const childUpdateResult = await prisma.category.updateMany({
                where: { parentId: oldCat.id },
                data: { parentId: newCat.id }
            });
            console.log(`Moved ${childUpdateResult.count} subcategories.`);

            console.log(`Deleting ${oldSlug}...`);
            await prisma.category.delete({ where: { slug: oldSlug } });
            console.log(`Deleted ${oldSlug}.`);
        } else {
            console.log(`Skipping ${oldSlug} -> ${newSlug} (one or both not found)`);
            if (!newCat) console.log(`Warning: New category ${newSlug} not found!`);

            // Try deleting if it exists but no newCat? No, safer to skip.
            if (oldCat && !newCat) {
                console.log(`Trying to delete ${oldSlug} anyway (checking for products first)...`);
                const count = await prisma.product.count({ where: { categoryId: oldCat.id } });
                if (count === 0) {
                    // Check children
                    const childrenCount = await prisma.category.count({ where: { parentId: oldCat.id } });
                    if (childrenCount === 0) {
                        await prisma.category.delete({ where: { slug: oldSlug } });
                        console.log(`Deleted empty ${oldSlug}.`);
                    } else {
                        console.log(`Cannot delete ${oldSlug}, has children.`);
                    }
                } else {
                    console.log(`Cannot delete ${oldSlug}, has products.`);
                }
            }
        }
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
