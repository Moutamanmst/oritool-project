"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    try {
        const children = await prisma.category.findMany({
            where: {
                parentId: { not: null }
            },
            include: {
                parent: true
            }
        });
        console.log(`Found ${children.length} child categories to merge.`);
        for (const child of children) {
            if (!child.parentId)
                continue;
            console.log(`Merging '${child.name_en}' -> '${child.parent?.name_en}'`);
            const result = await prisma.product.updateMany({
                where: { categoryId: child.id },
                data: { categoryId: child.parentId }
            });
            console.log(`  Moved ${result.count} products.`);
            await prisma.category.delete({
                where: { id: child.id }
            });
            console.log(`  Deleted child category '${child.name_en}'.`);
        }
        console.log('Migration complete.');
    }
    catch (e) {
        console.error(e);
    }
    finally {
        await prisma.$disconnect();
    }
}
main();
//# sourceMappingURL=merge-subcategories.js.map