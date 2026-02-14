"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                parent: true,
                _count: { select: { products: true, children: true } }
            }
        });
        console.log('--- All Categories ---');
        categories.forEach(c => {
            const type = c.parentId ? 'Subcategory' : 'Parent';
            const parentName = c.parent ? c.parent.slug : 'ROOT';
            console.log(`[${c.slug}] Type: ${type} | Parent: ${parentName} | Products: ${c._count.products} | Children: ${c._count.children}`);
        });
    }
    catch (e) {
        console.error(e);
    }
    finally {
        await prisma.$disconnect();
    }
}
main();
//# sourceMappingURL=list-all-cats.js.map