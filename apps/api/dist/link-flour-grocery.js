"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const flour = await prisma.category.findUnique({
        where: { slug: 'flour-groats' }
    });
    const grocery = await prisma.category.findUnique({
        where: { slug: 'grocery' }
    });
    if (!flour || !grocery) {
        console.error('Flour or Grocery not found');
        return;
    }
    await prisma.category.update({
        where: { id: flour.id },
        data: { parentId: grocery.id }
    });
    console.log(`Updated ${flour.name_en} to be child of ${grocery.name_en}`);
}
main()
    .catch(e => console.error(e))
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=link-flour-grocery.js.map