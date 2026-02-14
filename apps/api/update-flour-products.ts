
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const category = await prisma.category.findFirst({
        where: { slug: { in: ['flour-groats', 'flour-and-groats'] } }
    });

    if (!category) {
        console.error('Category Flour & Groats not found');
        return;
    }

    // 1. Delete generic "Groats" if exists
    await prisma.product.deleteMany({
        where: {
            slug: 'groats',
            categoryId: category.id
        }
    });

    // 2. Define products
    const products = [
        {
            slug: 'wheat-flour',
            name_en: 'Wheat Flour',
            name_uk: 'Пшеничне борошно',
            name_ru: 'Пшеничная мука',
            name_ar: 'دقيق القمح',
            desc_en: 'High quality wheat flour for baking and industrial use. Available in various grades.',
            desc_uk: 'Високоякісне пшеничне борошно для випічки та промислового використання. Доступне в різних сортах.',
            desc_ru: 'Высококачественная пшеничная мука для выпечки и промышленного использования.',
            desc_ar: 'دقيق قمح عالي الجودة للخبز والاستخدام الصناعي.',
            image: 'https://images.unsplash.com/photo-1586558452329-a1b635489439?auto=format&fit=crop&q=80&w=800'
        },
        {
            slug: 'corn-flour',
            name_en: 'Corn Flour',
            name_uk: 'Кукурудзяне борошно',
            name_ru: 'Кукурузная мука',
            name_ar: 'دقيق الذرة',
            desc_en: 'Fine corn flour, perfect for baking and cooking. Gluten-free option available.',
            desc_uk: 'Тонке кукурудзяне борошно, ідеальне для випічки та приготування страв.',
            desc_ru: 'Кукурузная мука тонкого помола, идеально подходит для выпечки.',
            desc_ar: 'دقيق ذرة ناعم، مثالي للخبز والطبخ.',
            image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=800'
        },
        {
            slug: 'buckwheat',
            name_en: 'Buckwheat',
            name_uk: 'Гречка',
            name_ru: 'Гречка',
            name_ar: 'الحنطة السوداء',
            desc_en: 'Premium roasted buckwheat groats. High nutritional value.',
            desc_uk: 'Добірна смажена гречана крупа. Висока харчова цінність.',
            desc_ru: 'Отборная жареная гречневая крупа. Высокая пищевая ценность.',
            desc_ar: 'جريش الحنطة السوداء المحمص الممتاز. قيمة غذائية عالية.',
            image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800' // Placeholder (grain)
        },
        {
            slug: 'oats',
            name_en: 'Oats',
            name_uk: 'Овес',
            name_ru: 'Овес',
            name_ar: 'شوفان',
            desc_en: 'Whole oats for processing or feed. High quality standard.',
            desc_uk: 'Цілісний овес для переробки або кормів. Високий стандарт якості.',
            desc_ru: 'Цельный овес для переработки или кормов.',
            desc_ar: 'شوفان كامل للمعالجة أو العلف.',
            image: 'https://images.unsplash.com/photo-1595855739886-f495d43e5365?auto=format&fit=crop&q=80&w=800' // Placeholder (barley-like)
        }
    ];

    for (const p of products) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: {
                name_en: p.name_en, name_uk: p.name_uk, name_ru: p.name_ru, name_ar: p.name_ar,
                desc_en: p.desc_en, desc_uk: p.desc_uk, desc_ru: p.desc_ru, desc_ar: p.desc_ar,
                categoryId: category.id,
                images: [p.image]
            },
            create: {
                slug: p.slug,
                name_en: p.name_en, name_uk: p.name_uk, name_ru: p.name_ru, name_ar: p.name_ar,
                desc_en: p.desc_en, desc_uk: p.desc_uk, desc_ru: p.desc_ru, desc_ar: p.desc_ar,
                categoryId: category.id,
                images: [p.image]
            }
        });
        console.log(`Upserted ${p.name_en}`);
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
