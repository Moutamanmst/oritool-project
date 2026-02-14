"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Додавання нових продуктів...');
    const grains = await prisma.category.findUnique({ where: { slug: 'grains' } });
    const grocery = await prisma.category.findUnique({ where: { slug: 'grocery' } });
    const farming = await prisma.category.findUnique({ where: { slug: 'farming-products' } });
    const soybeans = await prisma.category.findUnique({ where: { slug: 'soybeans' } });
    if (!grains || !grocery || !farming || !soybeans) {
        console.error('Категорії не знайдено!');
        return;
    }
    const products = [
        {
            slug: 'lentils',
            categoryId: grains.id,
            name_en: 'Lentils',
            name_uk: 'Сочевиця',
            name_ru: 'Чечевица',
            name_ar: 'عدس',
            desc_en: 'High-quality lentils for food processing and export',
            desc_uk: 'Високоякісна сочевиця для переробки та експорту',
            desc_ru: 'Высококачественная чечевица для переработки и экспорта',
            desc_ar: 'عدس عالي الجودة للمعالجة والتصدير',
        },
        {
            slug: 'hummus',
            categoryId: grocery.id,
            name_en: 'Hummus',
            name_uk: 'Хумус',
            name_ru: 'Хумус',
            name_ar: 'حمص',
            desc_en: 'Premium hummus products',
            desc_uk: 'Преміум хумус',
            desc_ru: 'Премиум хумус',
            desc_ar: 'حمص ممتاز',
        },
        {
            slug: 'peas',
            categoryId: grains.id,
            name_en: 'Peas',
            name_uk: 'Горох',
            name_ru: 'Горох',
            name_ar: 'بازلاء',
            desc_en: 'High-quality peas for food industry',
            desc_uk: 'Високоякісний горох для харчової промисловості',
            desc_ru: 'Высококачественный горох для пищевой промышленности',
            desc_ar: 'بازلاء عالية الجودة للصناعة الغذائية',
        },
        {
            slug: 'rice',
            categoryId: grains.id,
            name_en: 'Rice',
            name_uk: 'Рис',
            name_ru: 'Рис',
            name_ar: 'أرز',
            desc_en: 'Premium quality rice for export',
            desc_uk: 'Преміум рис для експорту',
            desc_ru: 'Премиум рис для экспорта',
            desc_ar: 'أرز ممتاز للتصدير',
        },
        {
            slug: 'beans',
            categoryId: grains.id,
            name_en: 'Beans',
            name_uk: 'Боби',
            name_ru: 'Бобы',
            name_ar: 'فول',
            desc_en: 'High-quality beans',
            desc_uk: 'Високоякісні боби',
            desc_ru: 'Высококачественные бобы',
            desc_ar: 'فول عالي الجودة',
        },
        {
            slug: 'kidney-beans',
            categoryId: grains.id,
            name_en: 'Kidney Beans',
            name_uk: 'Фасоль',
            name_ru: 'Фасоль',
            name_ar: 'فاصوليا',
            desc_en: 'Premium kidney beans',
            desc_uk: 'Преміум фасоль',
            desc_ru: 'Премиум фасоль',
            desc_ar: 'فاصوليا ممتازة',
        },
        {
            slug: 'dry-milk',
            categoryId: grocery.id,
            name_en: 'Dry Milk',
            name_uk: 'Сухе молоко',
            name_ru: 'Сухое молоко',
            name_ar: 'حليب مجفف',
            desc_en: 'High-quality powdered milk',
            desc_uk: 'Високоякісне сухе молоко',
            desc_ru: 'Высококачественное сухое молоко',
            desc_ar: 'حليب مجفف عالي الجودة',
        },
        {
            slug: 'pasta-spaghetti',
            categoryId: grocery.id,
            name_en: 'Pasta & Spaghetti',
            name_uk: 'Макарони, Спагетті',
            name_ru: 'Макароны, Спагетти',
            name_ar: 'معكرونة، سباغيتي',
            desc_en: 'Premium pasta and spaghetti',
            desc_uk: 'Преміум макарони та спагетті',
            desc_ru: 'Премиум макароны и спагетти',
            desc_ar: 'معكرونة وسباغيتي ممتازة',
        },
        {
            slug: 'soy',
            categoryId: soybeans.id,
            name_en: 'Soy',
            name_uk: 'Соя',
            name_ru: 'Соя',
            name_ar: 'صويا',
            desc_en: 'Premium soy products',
            desc_uk: 'Преміум соєві продукти',
            desc_ru: 'Премиум соевые продукты',
            desc_ar: 'منتجات الصويا الممتازة',
        },
        {
            slug: 'urea',
            categoryId: grocery.id,
            name_en: 'Urea',
            name_uk: 'Urea',
            name_ru: 'Мочевина',
            name_ar: 'يوريا',
            desc_en: 'Industrial grade urea',
            desc_uk: 'Промислова сечовина',
            desc_ru: 'Промышленная мочевина',
            desc_ar: 'يوريا صناعية',
        },
        {
            slug: 'nutella-chocolate',
            categoryId: grocery.id,
            name_en: 'Nutella & Chocolate',
            name_uk: 'Nutella & шоколад',
            name_ru: 'Nutella & шоколад',
            name_ar: 'نوتيلا وشوكولاتة',
            desc_en: 'Premium Nutella and chocolate products',
            desc_uk: 'Преміум Nutella та шоколад',
            desc_ru: 'Премиум Nutella и шоколад',
            desc_ar: 'نوتيلا وشوكولاتة ممتازة',
        },
        {
            slug: 'juices',
            categoryId: grocery.id,
            name_en: 'Juices',
            name_uk: 'Соки',
            name_ru: 'Соки',
            name_ar: 'عصائر',
            desc_en: 'Premium fruit juices',
            desc_uk: 'Преміум фруктові соки',
            desc_ru: 'Премиум фруктовые соки',
            desc_ar: 'عصائر فواكه ممتازة',
        },
        {
            slug: 'energy-drink',
            categoryId: grocery.id,
            name_en: 'Energy Drink',
            name_uk: 'Енергетичний напій',
            name_ru: 'Энергетический напиток',
            name_ar: 'مشروب طاقة',
            desc_en: 'Premium energy drinks',
            desc_uk: 'Преміум енергетичні напої',
            desc_ru: 'Премиум энергетические напитки',
            desc_ar: 'مشروبات طاقة ممتازة',
        },
        {
            slug: 'beef-lamb',
            categoryId: farming.id,
            name_en: 'Beef & Lamb',
            name_uk: 'Яловичина & баранина',
            name_ru: 'Говядина & баранина',
            name_ar: 'لحم بقري ولحم ضأن',
            desc_en: 'Premium beef and lamb meat',
            desc_uk: 'Преміум яловичина та баранина',
            desc_ru: 'Премиум говядина и баранина',
            desc_ar: 'لحم بقري وضأن ممتاز',
        },
    ];
    for (const product of products) {
        await prisma.product.upsert({
            where: { slug: product.slug },
            update: product,
            create: product,
        });
        console.log(`✅ Product created/updated: ${product.name_uk}`);
    }
    console.log('✅ Всі продукти додано!');
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=add-new-products.js.map