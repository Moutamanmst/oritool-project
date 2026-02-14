"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const category = await prisma.category.findUnique({
        where: { slug: 'flour-groats' }
    });
    if (!category) {
        console.error('Category not found');
        return;
    }
    const products = [
        {
            name_en: 'Wheat Flour',
            name_uk: 'Пшеничне борошно',
            name_ru: 'Пшеничная мука',
            name_ar: 'دقيق القمح',
            slug: 'wheat-flour',
            desc_en: 'High quality wheat flour for baking and industrial use. Available in various grades (Higher, First, Second grade).',
            desc_uk: 'Високоякісне пшеничне борошно для випічки та промислового використання. Доступне в різних сортах (Вищий, Перший, Другий сорт).',
            desc_ru: 'Высококачественная пшеничная мука для выпечки и промышленного использования. Доступна в различных сортах.',
            desc_ar: 'دقيق قمح عالي الجودة للخبز والاستخدام الصناعي. متوفر بدرجات مختلفة.',
            categoryId: category.id,
            images: ['https://images.unsplash.com/photo-1586558452329-a1b635489439?auto=format&fit=crop&q=80&w=800']
        },
        {
            name_en: 'Groats',
            name_uk: 'Крупи',
            name_ru: 'Крупы',
            name_ar: 'جريش',
            slug: 'groats',
            desc_en: 'Various types of groats including buckwheat, millet, and others. Cleaned and processed for export.',
            desc_uk: 'Різні види круп, включаючи гречку, пшоно та інші. Очищені та оброблені для експорту.',
            desc_ru: 'Различные виды круп, включая гречку, пшено и другие. Очищенные и обработанные для экспорта.',
            desc_ar: 'أنواع مختلفة من الجريش بما في ذلك الحنطة السوداء والدخن وغيرها. منظفة ومعالجة للتصدير.',
            categoryId: category.id,
            images: ['https://images.unsplash.com/photo-1627916607164-7b95029a544a?auto=format&fit=crop&q=80&w=800']
        }
    ];
    for (const p of products) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: p,
            create: p
        });
        console.log(`Upserted ${p.name_en}`);
    }
}
main()
    .catch(e => console.error(e))
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed-flour.js.map