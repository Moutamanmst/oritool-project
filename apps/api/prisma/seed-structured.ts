
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding Structured Data with HIGH QUALITY Images...');

    // Clean up
    await prisma.product.deleteMany({});
    await prisma.category.deleteMany({});
    console.log('Cleanup complete.');

    // 1. GRAINS (Зернові) - Image: Harvest/Grain pile
    const grains = await prisma.category.create({
        data: {
            slug: 'grains',
            name_en: 'Grains', name_uk: 'Зернові', name_ru: 'Зерновые', name_ar: 'حبوب',
            image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=1200',
            sortOrder: 10
        }
    });

    // 2. OIL (Олія) - Image: Sunflower oil bottle/field
    const oil = await prisma.category.create({
        data: {
            slug: 'oil',
            name_en: 'Oil', name_uk: 'Олія', name_ru: 'Масло', name_ar: 'زيوت',
            image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1200',
            sortOrder: 20
        }
    });

    // 3. GROCERIES (Бакалія) - Image: Sacks of flour/sugar
    const groceries = await prisma.category.create({
        data: {
            slug: 'groceries',
            name_en: 'Groceries', name_uk: 'Бакалія', name_ru: 'Бакалея', name_ar: 'بقوليات',
            image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 30
        }
    });

    // 4. FARM PRODUCTS (Фермерські продукти) - Image: Farm animals/Eggs
    const farm = await prisma.category.create({
        data: {
            slug: 'farm-products',
            name_en: 'Farm Products', name_uk: 'Фермерські продукти', name_ru: 'Фермерские продукты', name_ar: 'المنتجات الزراعية',
            image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=1200", // Chicken/Meat
            sortOrder: 40
        }
    });

    // --- SUBCATEGORIES & PRODUCTS ---

    // Wheat (under Grains)
    const wheat = await prisma.category.create({
        data: {
            parentId: grains.id,
            slug: 'wheat',
            name_en: 'Wheat', name_uk: 'Пшениця', name_ru: 'Пшеница', name_ar: 'قمح',
            image: "https://images.unsplash.com/photo-1542601906990-24ccd08d7455?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 11
        }
    });
    await prisma.product.createMany({
        data: [
            {
                categoryId: wheat.id,
                slug: 'food-wheat',
                name_en: 'Food Wheat', name_uk: 'Продовольча Пшениця', name_ru: 'Продовольственная Пшеница', name_ar: 'قمح غذائي',
                desc_uk: 'Види: м’яка, тверда. Основні ринки: ЄС, Єгипет, Туреччина.',
                desc_en: 'Types: Soft, Hard. Main Markets: EU, Egypt, Turkey.',
                desc_ru: 'Виды: мягкая, твердая. Основные рынки: ЕС, Египет, Турция.',
                desc_ar: 'الأنواع: طري، صلب. الأسواق الرئيسية: الاتحاد الأوروبي، مصر، تركيا.',
                images: ["https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=1200"]
            },
            {
                categoryId: wheat.id,
                slug: 'feed-wheat',
                name_en: 'Feed Wheat', name_uk: 'Фуражна Пшениця', name_ru: 'Фуражная Пшеница', name_ar: 'قمح علفي',
                desc_uk: 'Використовується для корму тварин.',
                desc_en: 'Used for animal feed.',
                desc_ru: 'Используется для корма животных.',
                desc_ar: 'يستخدم كعلف للحيوانات.',
                images: ["https://images.unsplash.com/photo-1542601906990-24ccd08d7455?auto=format&fit=crop&q=80&w=1200"]
            }
        ]
    });

    // Corn (under Grains)
    const corn = await prisma.category.create({
        data: {
            parentId: grains.id,
            slug: 'corn',
            name_en: 'Corn', name_uk: 'Кукурудза', name_ru: 'Кукуруза', name_ar: 'ذرة',
            image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 12
        }
    });
    await prisma.product.create({
        data: {
            categoryId: corn.id,
            slug: 'corn-grain',
            name_en: 'Corn', name_uk: 'Кукурудза', name_ru: 'Кукуруза', name_ar: 'ذرة',
            desc_uk: 'Призначення: Корми для тварин, переробка.',
            desc_en: 'Purpose: Animal feed, processing.',
            desc_ru: 'Назначение: Корма для животных, переработка.',
            desc_ar: 'الغرض: علف الحيوانات، المعالجة.',
            images: ["https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=1200"]
        }
    });

    // Barley (under Grains)
    const barley = await prisma.category.create({
        data: {
            parentId: grains.id,
            slug: 'barley',
            name_en: 'Barley', name_uk: 'Ячмінь', name_ru: 'Ячмень', name_ar: 'شعير',
            image: "https://images.unsplash.com/photo-1573059223706-e79435b6f700?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 13
        }
    });
    await prisma.product.createMany({
        data: [
            {
                categoryId: barley.id,
                slug: 'feed-barley',
                name_en: 'Feed Barley', name_uk: 'Кормовий Ячмінь', name_ru: 'Кормовой Ячмень', name_ar: 'شعير علفي',
                desc_uk: 'Ринки: Саудівська Аравія, Китай, Туреччина.',
                desc_en: 'Markets: Saudi Arabia, China, Turkey.',
                desc_ru: 'Рынки: Саудовская Аравия, Китай, Турция.',
                desc_ar: 'الأسواق: السعودية، الصين، تركيا.',
                images: ["https://images.unsplash.com/photo-1573059223706-e79435b6f700?auto=format&fit=crop&q=80&w=1200"]
            },
            {
                categoryId: barley.id,
                slug: 'malting-barley',
                name_en: 'Malting Barley', name_uk: 'Пивоварний Ячмінь', name_ru: 'Пивоваренный Ячмень', name_ar: 'شعير للتخمير',
                desc_uk: 'Вища вартість. Призначення: пивоваріння.',
                desc_en: 'Higher value. Purpose: Brewing.',
                desc_ru: 'Более высокая стоимость. Назначение: пивоварение.',
                desc_ar: 'قيمة أعلى. الغرض: تخمير.',
                images: ["https://images.unsplash.com/photo-1573059223706-e79435b6f700?auto=format&fit=crop&q=80&w=1200"]
            }
        ]
    });

    // Soybeans (under Grains)
    const soybeans = await prisma.category.create({
        data: {
            parentId: grains.id,
            slug: 'soybeans',
            name_en: 'Soybeans & Products', name_uk: 'Соєві боби та продукти', name_ru: 'Соевые бобы и продукты', name_ar: 'فول الصويا ومنتجاته',
            image: "https://images.unsplash.com/photo-1559815033-55913ef45938?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 14
        }
    });
    await prisma.product.createMany({
        data: [
            {
                categoryId: soybeans.id,
                slug: 'whole-soybeans',
                name_en: 'Soybeans', name_uk: 'Соєві боби', name_ru: 'Соевые бобы', name_ar: 'فول الصويا',
                desc_uk: 'Затребувана не-ГМО соя.',
                desc_en: 'Non-GMO soy is in demand.',
                desc_ru: 'Востребована не-ГМО соя.',
                desc_ar: 'فول الصويا غير المعدل وراثياً مطلوب.',
                images: ["https://images.unsplash.com/photo-1559815033-55913ef45938?auto=format&fit=crop&q=80&w=1200"]
            },
            {
                categoryId: soybeans.id,
                slug: 'soybean-meal',
                name_en: 'Soybean Meal', name_uk: 'Соєвий шрот', name_ru: 'Соевый шрот', name_ar: 'وجبة فول الصويا',
                desc_uk: 'Продукт переробки сої.',
                desc_en: 'Soy processing product.',
                desc_ru: 'Продукт переработки сои.',
                desc_ar: 'منتج معالجة الصويا.',
                images: ["https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&q=80&w=1200"]
            }
        ]
    });

    // Sunflower Oil (under Oil)
    const sunOil = await prisma.category.create({
        data: {
            parentId: oil.id,
            slug: 'sunflower-oil',
            name_en: 'Sunflower Oil', name_uk: 'Соняшникова олія', name_ru: 'Подсолнечное масло', name_ar: 'زيت عباد الشمس',
            image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 21
        }
    });
    await prisma.product.createMany({
        data: [
            {
                categoryId: sunOil.id,
                slug: 'refined-sunflower-oil',
                name_en: 'Refined Sunflower Oil', name_uk: 'Рафінована Соняшникова олія', name_ru: 'Рафинированное подсолнечное масло', name_ar: 'زيت عباد الشمس المكرر',
                desc_uk: 'Україна — світовий лідер.',
                desc_en: 'Ukraine is a world leader.',
                desc_ru: 'Украина — мировой лидер.',
                desc_ar: 'أوكرانيا رائدة عالمياً.',
                images: ["https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=1200"]
            },
            {
                categoryId: sunOil.id,
                slug: 'unrefined-sunflower-oil',
                name_en: 'Unrefined Sunflower Oil', name_uk: 'Нерафінована Соняшникова олія', name_ru: 'Нерафинированное подсолнечное масло', name_ar: 'زيت عباد الشمس غير المكرر',
                desc_uk: 'Експорт наливом.',
                desc_en: 'Bulk export.',
                desc_ru: 'Экспорт наливом.',
                desc_ar: 'تصدير سائب.',
                images: ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1200"]
            }
        ]
    });

    // Rapeseed Oil (under Oil)
    const rapeOil = await prisma.category.create({
        data: {
            parentId: oil.id,
            slug: 'rapeseed-oil',
            name_en: 'Rapeseed Oil', name_uk: 'Ріпакова олія', name_ru: 'Рапсовое масло', name_ar: 'زيت بذور اللفت',
            image: "https://images.unsplash.com/photo-1522566270440-6644f2d3a778?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 22
        }
    });
    await prisma.product.create({
        data: {
            categoryId: rapeOil.id,
            slug: 'rapeseed-oil-product',
            name_en: 'Rapeseed Oil', name_uk: 'Ріпакова олія', name_ru: 'Рапсовое масло', name_ar: 'زيت بذور اللفت',
            desc_uk: 'Призначення: Харчова промисловість, Біодизель.',
            desc_en: 'Purpose: Food Industry, Biodiesel.',
            desc_ru: 'Назначение: Пищевая промышленность, Биодизель.',
            desc_ar: 'الغرض: الصناعات الغذائية، وقود الديزل الحيوي.',
            images: ["https://images.unsplash.com/photo-1522566270440-6644f2d3a778?auto=format&fit=crop&q=80&w=1200"]
        }
    });

    // Sugar (under Groceries)
    const sugar = await prisma.category.create({
        data: {
            parentId: groceries.id,
            slug: 'sugar',
            name_en: 'Sugar', name_uk: 'Цукор', name_ru: 'Сахар', name_ar: 'سكر',
            image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 31
        }
    });
    await prisma.product.create({
        data: {
            categoryId: sugar.id,
            slug: 'white-sugar',
            name_en: 'White Crystal Sugar', name_uk: 'Білий кристалічний цукор', name_ru: 'Белый кристаллический сахар', name_ar: 'سكر أبيض بلوري',
            desc_uk: 'Залежить від квот. Потрібні сертифікати походження.',
            desc_en: 'Depends on quotas. Certificate of origin required.',
            desc_ru: 'Зависит от квот. Требуются сертификаты происхождения.',
            desc_ar: 'يعتمد على الحصص. شهادة المنشأ مطلوبة.',
            images: ["https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&q=80&w=1200"]
        }
    });

    // Flour & Groats (under Groceries)
    const flour = await prisma.category.create({
        data: {
            parentId: groceries.id,
            slug: 'flour-groats',
            name_en: 'Flour & Groats', name_uk: 'Борошно та крупи', name_ru: 'Мука и крупы', name_ar: 'دقيق وحبوب',
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 32
        }
    });
    await prisma.product.createMany({
        data: [
            {
                categoryId: flour.id,
                slug: 'wheat-flour',
                name_en: 'Wheat Flour', name_uk: 'Пшеничне борошно', name_ru: 'Пшеничная мука', name_ar: 'دقيق القمح',
                desc_uk: 'Вища додана вартість.',
                desc_en: 'Higher added value.',
                desc_ru: 'Более высокая добавленная стоимость.',
                desc_ar: 'قيمة مضافة أعلى.',
                images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1200"]
            },
            {
                categoryId: flour.id,
                slug: 'buckwheat',
                name_en: 'Buckwheat', name_uk: 'Гречка', name_ru: 'Гречка', name_ar: 'حنطة سوداء',
                desc_uk: 'Популярна крупа.',
                desc_en: 'Popular groat.',
                desc_ru: 'Популярная крупа.',
                desc_ar: 'حبوب شائعة.',
                images: ["https://images.unsplash.com/photo-1505575967455-40e256f73376?auto=format&fit=crop&q=80&w=1200"]
            }
        ]
    });

    // Poultry (under Farm Products)
    const poultry = await prisma.category.create({
        data: {
            parentId: farm.id,
            slug: 'poultry',
            name_en: 'Poultry Meat', name_uk: 'М’ясо птиці', name_ru: 'Мясо птицы', name_ar: 'لحوم الدواجن',
            image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 41
        }
    });
    await prisma.product.createMany({
        data: [
            {
                categoryId: poultry.id,
                slug: 'chilled-poultry',
                name_en: 'Chilled Poultry', name_uk: 'Охолоджене м’ясо птиці', name_ru: 'Охлажденное мясо птицы', name_ar: 'دواجن مبردة',
                desc_uk: 'Суворі ветеринарні вимоги.',
                desc_en: 'Strict veterinary requirements.',
                desc_ru: 'Строгие ветеринарные требования.',
                desc_ar: 'متطلبات بيطرية صارمة.',
                images: ["https://images.unsplash.com/photo-1615967699703-9d89241b71d9?auto=format&fit=crop&q=80&w=1200"]
            },
            {
                categoryId: poultry.id,
                slug: 'frozen-poultry',
                name_en: 'Frozen Poultry', name_uk: 'Заморожене м’ясо птиці', name_ru: 'Замороженное мясо птицы', name_ar: 'دواجن مجمدة',
                desc_uk: 'Зручно для транспортування.',
                desc_en: 'Convenient for transport.',
                desc_ru: 'Удобно для транспортировки.',
                desc_ar: 'ملائم للنقل.',
                images: ["https://images.unsplash.com/photo-1615967699703-9d89241b71d9?auto=format&fit=crop&q=80&w=1200"]
            }
        ]
    });

    // Eggs (under Farm Products)
    const eggs = await prisma.category.create({
        data: {
            parentId: farm.id,
            slug: 'eggs',
            name_en: 'Eggs', name_uk: 'Яйця', name_ru: 'Яйца', name_ar: 'بيض',
            image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 42
        }
    });
    await prisma.product.create({
        data: {
            categoryId: eggs.id,
            slug: 'table-eggs',
            name_en: 'Table Eggs', name_uk: 'Столові яйця', name_ru: 'Столовые яйца', name_ar: 'بيض المائدة',
            desc_uk: 'Свіжі яйця — складна логістика.',
            desc_en: 'Fresh eggs — complex logistics.',
            desc_ru: 'Свежие яйца — сложная логистика.',
            desc_ar: 'بيض طازج — لوجستيات معقدة.',
            images: ["https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=1200"]
        }
    });

    // Honey (under Farm Products)
    const honey = await prisma.category.create({
        data: {
            parentId: farm.id,
            slug: 'honey',
            name_en: 'Honey', name_uk: 'Мед', name_ru: 'Мёд', name_ar: 'عسل',
            image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=1200",
            sortOrder: 43
        }
    });
    await prisma.product.create({
        data: {
            categoryId: honey.id,
            slug: 'sunflower-honey',
            name_en: 'Sunflower Honey', name_uk: 'Соняшниковий Мед', name_ru: 'Подсолнечный Мед', name_ar: 'عسل عباد الشمس',
            desc_uk: 'Україна входить у топ світових експортерів.',
            desc_en: 'Ukraine is a top world exporter.',
            desc_ru: 'Украина входит в топ мировых экспортеров.',
            desc_ar: 'أوكرانيا من كبار المصدرين عالمياً.',
            images: ["https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=1200"]
        }
    });

    console.log('Seeding Structured Data Complete.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
