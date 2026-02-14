"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const soy = await prisma.category.findFirst({
        where: { slug: 'soybeans' }
    });
    const grains = await prisma.category.findUnique({
        where: { slug: 'grains' }
    });
    if (!soy || !grains) {
        console.error('Soy or Grains not found');
        return;
    }
    await prisma.category.update({
        where: { id: soy.id },
        data: { parentId: grains.id }
    });
    console.log(`Updated ${soy.name_en} to be child of ${grains.name_en}`);
}
main()
    .catch(e => console.error(e))
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=relink-soy-grains.js.map