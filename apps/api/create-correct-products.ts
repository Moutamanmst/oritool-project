import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const PRODUCTS = [
    {
        slug: 'wheat',
        categorySlug: 'wheat',
        name_uk: 'Пшениця',
        name_en: 'Wheat',
        name_ru: 'Пшеница',
        name_ar: 'قمح',
        desc_uk: `Види:
• Продовольча (м'яка, тверда)
• Фуражна

Форми експорту:
• Насипом (bulk)
• У мішках / біг-бегах

Основні ринки:
ЄС, Єгипет, Туреччина, Близький Схід, Африка

Особливості:
• Потрібні сертифікати якості та фітосанітарні документи
• Ціна залежить від вмісту протеїну та клейковини`,
        desc_en: `Types:
• Food grade (soft, hard)
• Fodder

Export forms:
• Bulk
• In bags / big-bags

Main markets:
EU, Egypt, Turkey, Middle East, Africa

Features:
• Quality certificates and phytosanitary documents required
• Price depends on protein and gluten content`,
        desc_ru: `Виды:
• Продовольственная (мягкая, твердая)
• Фуражная

Формы экспорта:
• Насыпью (bulk)
• В мешках / биг-бегах

Основные рынки:
ЕС, Египет, Турция, Ближний Восток, Африка

Особенности:
• Требуются сертификаты качества и фитосанитарные документы
• Цена зависит от содержания протеина и клейковины`,
        desc_ar: `الأنواع:
• غذائي (ناعم، صلب)
• علفي

أشكال التصدير:
• سائب
• في أكياس / أكياس كبيرة

الأسواق الرئيسية:
الاتحاد الأوروبي، مصر، تركيا، الشرق الأوسط، أفريقيا

الميزات:
• شهادات الجودة والمستندات الصحية النباتية مطلوبة
• السعر يعتمد على محتوى البروتين والغلوتين`
    },
    {
        slug: 'corn',
        categorySlug: 'corn',
        name_uk: 'Кукурудза',
        name_en: 'Corn',
        name_ru: 'Кукуруза',
        name_ar: 'ذرة',
        desc_uk: `Призначення:
• Корми для тварин
• Переробка (крохмаль, спирт, біоетанол)

Форми експорту:
• Насипом
• У контейнерах

Основні ринки:
ЄС, Китай, Іспанія, Італія, Єгипет

Особливості:
• Високий попит протягом усього року
• Важлива вологість зерна`,
        desc_en: `Purpose:
• Animal feed
• Processing (starch, alcohol, bioethanol)

Export forms:
• Bulk
• In containers

Main markets:
EU, China, Spain, Italy, Egypt

Features:
• High demand throughout the year
• Grain moisture is important`,
        desc_ru: `Назначение:
• Корма для животных
• Переработка (крахмал, спирт, биоэтанол)

Формы экспорта:
• Насыпью
• В контейнерах

Основные рынки:
ЕС, Китай, Испания, Италия, Египет

Особенности:
• Высокий спрос в течение всего года
• Важна влажность зерна`,
        desc_ar: `الغرض:
• علف للحيوانات
• المعالجة (النشا، الكحول، الإيثانول الحيوي)

أشكال التصدير:
• سائب
• في حاويات

الأسواق الرئيسية:
الاتحاد الأوروبي، الصين، إسبانيا، إيطاليا، مصر

الميزات:
• طلب مرتفع على مدار السنة
• رطوبة الحبوب مهمة`
    },
    {
        slug: 'barley',
        categorySlug: 'barley',
        name_uk: 'Ячмінь',
        name_en: 'Barley',
        name_ru: 'Ячмень',
        name_ar: 'شعير',
        desc_uk: `Призначення:
• Кормовий
• Пивоварний

Форми експорту:
• Насипом

Основні ринки:
Саудівська Аравія, Китай, Туреччина

Особливості:
• Пивоварний ячмінь дорожчий
• Суворі вимоги до якості`,
        desc_en: `Purpose:
• Feed
• Brewing

Export forms:
• Bulk

Main markets:
Saudi Arabia, China, Turkey

Features:
• Brewing barley is more expensive
• Strict quality requirements`,
        desc_ru: `Назначение:
• Кормовой
• Пивоваренный

Формы экспорта:
• Насыпью

Основные рынки:
Саудовская Аравия, Китай, Турция

Особенности:
• Пивоваренный ячмень дороже
• Строгие требования к качеству`,
        desc_ar: `الغرض:
• علف
• تخمير

أشكال التصدير:
• سائب

الأسواق الرئيسية:
المملكة العربية السعودية، الصين، تركيا

الميزات:
• الشعير للتخمير أغلى
• متطلبات جودة صارمة`
    },
    {
        slug: 'sunflower-oil',
        categorySlug: 'sunflower-oil',
        name_uk: 'Соняшникова олія',
        name_en: 'Sunflower Oil',
        name_ru: 'Подсолнечное масло',
        name_ar: 'زيت عباد الشمس',
        desc_uk: `Види:
• Рафінована
• Нерафінована

Форми експорту:
• Наливом (танкери)
• Пляшки, каністри

Основні ринки:
Індія, Китай, ЄС, Близький Схід

Особливості:
• Україна — світовий лідер
• Висока маржинальність`,
        desc_en: `Types:
• Refined
• Unrefined

Export forms:
• Tankers
• Bottles, canisters

Main markets:
India, China, EU, Middle East

Features:
• Ukraine is a world leader
• High profitability`,
        desc_ru: `Виды:
• Рафинированное
• Нерафинированное

Формы экспорта:
• Наливом (танкеры)
• Бутылки, канистры

Основные рынки:
Индия, Китай, ЕС, Ближний Восток

Особенности:
• Украина — мировой лидер
• Высокая маржинальность`,
        desc_ar: `الأنواع:
• مكرر
• غير مكرر

أشكال التصدير:
• ناقلات
• زجاجات، علب

الأسواق الرئيسية:
الهند، الصين، الاتحاد الأوروبي، الشرق الأوسط

الميزات:
• أوكرانيا رائدة عالمية
• ربحية عالية`
    },
    {
        slug: 'rapeseed-oil',
        categorySlug: 'rapeseed-oil',
        name_uk: 'Ріпакова олія',
        name_en: 'Rapeseed Oil',
        name_ru: 'Рапсовое масло',
        name_ar: 'زيت بذور اللفت',
        desc_uk: `Призначення:
• Харчова промисловість
• Біодизель

Форми експорту:
• Наливом
• Каністри

Основні ринки:
ЄС (Німеччина, Франція, Польща)

Особливості:
• Стабільний попит
• Часто експортується для енергетики`,
        desc_en: `Purpose:
• Food industry
• Biodiesel

Export forms:
• Tankers
• Canisters

Main markets:
EU (Germany, France, Poland)

Features:
• Stable demand
• Often exported for energy`,
        desc_ru: `Назначение:
• Пищевая промышленность
• Биодизель

Формы экспорта:
• Наливом
• Канистры

Основные рынки:
ЕС (Германия, Франция, Польша)

Особенности:
• Стабильный спрос
• Часто экспортируется для энергетики`,
        desc_ar: `الغرض:
• الصناعة الغذائية
• وقود الديزل الحيوي

أشكال التصدير:
• ناقلات
• علب

الأسواق الرئيسية:
الاتحاد الأوروبي (ألمانيا، فرنسا، بولندا)

الميزات:
• طلب مستقر
• غالبًا ما يتم تصديره للطاقة`
    },
    {
        slug: 'soybeans-products',
        categorySlug: 'soybeans',
        name_uk: 'Соєві боби та продукти переробки',
        name_en: 'Soybeans & Processing Products',
        name_ru: 'Соевые бобы и продукты переработки',
        name_ar: 'فول الصويا ومنتجات المعالجة',
        desc_uk: `Види продукції:
• Соєві боби
• Соєвий шрот
• Соєва олія

Основні ринки:
ЄС, Туреччина, Азія

Особливості:
• Затребувана не-ГМО соя
• Добре підходить для глибокої переробки`,
        desc_en: `Product types:
• Soybeans
• Soybean meal
• Soybean oil

Main markets:
EU, Turkey, Asia

Features:
• Non-GMO soybeans in demand
• Good for deep processing`,
        desc_ru: `Виды продукции:
• Соевые бобы
• Соевый шрот
• Соевое масло

Основные рынки:
ЕС, Турция, Азия

Особенности:
• Востребована не-ГМО соя
• Хорошо подходит для глубокой переработки`,
        desc_ar: `أنواع المنتجات:
• فول الصويا
• دقيق فول الصويا
• زيت فول الصويا

الأسواق الرئيسية:
الاتحاد الأوروبي، تركيا، آسيا

الميزات:
• فول الصويا غير المعدل وراثيًا مطلوب
• مناسب للمعالجة العميقة`
    },
    {
        slug: 'sugar',
        categorySlug: 'sugar',
        name_uk: 'Цукор',
        name_en: 'Sugar',
        name_ru: 'Сахар',
        name_ar: 'سكر',
        desc_uk: `Форма експорту:
• Білий кристалічний
• У мішках

Основні ринки:
ЄС, Близький Схід

Особливості:
• Залежить від квот
• Потрібні сертифікати походження`,
        desc_en: `Export form:
• White crystalline
• In bags

Main markets:
EU, Middle East

Features:
• Depends on quotas
• Certificates of origin required`,
        desc_ru: `Форма экспорта:
• Белый кристаллический
• В мешках

Основные рынки:
ЕС, Ближний Восток

Особенности:
• Зависит от квот
• Требуются сертификаты происхождения`,
        desc_ar: `شكل التصدير:
• بلوري أبيض
• في أكياس

الأسواق الرئيسية:
الاتحاد الأوروبي، الشرق الأوسط

الميزات:
• يعتمد على الحصص
• شهادات المنشأ مطلوبة`
    },
    {
        slug: 'wheat-flour',
        categorySlug: 'flour',
        name_uk: 'Пшеничне борошно',
        name_en: 'Wheat Flour',
        name_ru: 'Пшеничная мука',
        name_ar: 'دقيق القمح',
        desc_uk: `Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`,
        desc_en: `Export forms:
• Bags
• Consumer packaging

Main markets:
EU, Africa, Middle East

Features:
• Higher added value
• Brand and packaging are important`,
        desc_ru: `Формы экспорта:
• Мешки
• Потребительская упаковка

Основные рынки:
ЕС, Африка, Ближний Восток

Особенности:
• Более высокая добавленная стоимость
• Важны бренд и упаковка`,
        desc_ar: `أشكال التصدير:
• أكياس
• تغليف المستهلك

الأسواق الرئيسية:
الاتحاد الأوروبي، أفريقيا، الشرق الأوسط

الميزات:
• قيمة مضافة أعلى
• العلامة التجارية والتغليف مهمان`
    },
    {
        slug: 'corn-flour',
        categorySlug: 'flour',
        name_uk: 'Кукурудзяне борошно',
        name_en: 'Corn Flour',
        name_ru: 'Кукурузная мука',
        name_ar: 'دقيق الذرة',
        desc_uk: `Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`,
        desc_en: `Export forms:
• Bags
• Consumer packaging

Main markets:
EU, Africa, Middle East

Features:
• Higher added value
• Brand and packaging are important`,
        desc_ru: `Формы экспорта:
• Мешки
• Потребительская упаковка

Основные рынки:
ЕС, Африка, Ближний Восток

Особенности:
• Более высокая добавленная стоимость
• Важны бренд и упаковка`,
        desc_ar: `أشكال التصدير:
• أكياس
• تغليف المستهلك

الأسواق الرئيسية:
الاتحاد الأوروبي، أفريقيا، الشرق الأوسط

الميزات:
• قيمة مضافة أعلى
• العلامة التجارية والتغليف مهمان`
    },
    {
        slug: 'buckwheat',
        categorySlug: 'groats',
        name_uk: 'Гречка',
        name_en: 'Buckwheat',
        name_ru: 'Гречка',
        name_ar: 'الحنطة السوداء',
        desc_uk: `Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`,
        desc_en: `Export forms:
• Bags
• Consumer packaging

Main markets:
EU, Africa, Middle East

Features:
• Higher added value
• Brand and packaging are important`,
        desc_ru: `Формы экспорта:
• Мешки
• Потребительская упаковка

Основные рынки:
ЕС, Африка, Ближний Восток

Особенности:
• Более высокая добавленная стоимость
• Важны бренд и упаковка`,
        desc_ar: `أشكال التصدير:
• أكياس
• تغليف المستهلك

الأسواق الرئيسية:
الاتحاد الأوروبي، أفريقيا، الشرق الأوسط

الميزات:
• قيمة مضافة أعلى
• العلامة التجارية والتغليف مهمان`
    },
    {
        slug: 'oats',
        categorySlug: 'groats',
        name_uk: 'Овес',
        name_en: 'Oats',
        name_ru: 'Овес',
        name_ar: 'الشوفان',
        desc_uk: `Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`,
        desc_en: `Export forms:
• Bags
• Consumer packaging

Main markets:
EU, Africa, Middle East

Features:
• Higher added value
• Brand and packaging are important`,
        desc_ru: `Формы экспорта:
• Мешки
• Потребительская упаковка

Основные рынки:
ЕС, Африка, Ближний Восток

Особенности:
• Более высокая добавленная стоимость
• Важны бренд и упаковка`,
        desc_ar: `أشكال التصدير:
• أكياس
• تغليف المستهلك

الأسواق الرئيسية:
الاتحاد الأوروبي، أفريقيا، الشرق الأوسط

الميزات:
• قيمة مضافة أعلى
• العلامة التجارية والتغليف مهمان`
    },
    {
        slug: 'poultry-meat',
        categorySlug: 'poultry',
        name_uk: "М'ясо птиці",
        name_en: 'Poultry Meat',
        name_ru: 'Мясо птицы',
        name_ar: 'لحم دواجن',
        desc_uk: `Види:
• Охолоджене
• Заморожене

Основні ринки:
ЄС, Саудівська Аравія, ОАЕ

Особливості:
• Суворі ветеринарні вимоги
• Високий експортний потенціал`,
        desc_en: `Types:
• Chilled
• Frozen

Main markets:
EU, Saudi Arabia, UAE

Features:
• Strict veterinary requirements
• High export potential`,
        desc_ru: `Виды:
• Охлажденное
• Замороженное

Основные рынки:
ЕС, Саудовская Аравия, ОАЭ

Особенности:
• Строгие ветеринарные требования
• Высокий экспортный потенциал`,
        desc_ar: `الأنواع:
• مبرد
• مجمد

الأسواق الرئيسية:
الاتحاد الأوروبي، المملكة العربية السعودية، الإمارات العربية المتحدة

الميزات:
• متطلبات بيطرية صارمة
• إمكانات تصدير عالية`
    },
    {
        slug: 'eggs',
        categorySlug: 'eggs',
        name_uk: 'Яйця',
        name_en: 'Eggs',
        name_ru: 'Яйца',
        name_ar: 'بيض',
        desc_uk: `Форми:
• Столові яйця
• Яєчний порошок

Основні ринки:
ЄС, Близький Схід

Особливості:
• Свіжі яйця — складна логістика
• Порошок експортувати простіше`,
        desc_en: `Forms:
• Table eggs
• Egg powder

Main markets:
EU, Middle East

Features:
• Fresh eggs - complex logistics
• Powder is easier to export`,
        desc_ru: `Формы:
• Столовые яйца
• Яичный порошок

Основные рынки:
ЕС, Ближний Восток

Особенности:
• Свежие яйца — сложная логистика
• Порошок экспортировать проще`,
        desc_ar: `الأشكال:
• بيض المائدة
• مسحوق البيض

الأسواق الرئيسية:
الاتحاد الأوروبي، الشرق الأوسط

الميزات:
• البيض الطازج - لوجستيات معقدة
• المسحوق أسهل في التصدير`
    },
    {
        slug: 'honey',
        categorySlug: 'honey',
        name_uk: 'Мед',
        name_en: 'Honey',
        name_ru: 'Мед',
        name_ar: 'عسل',
        desc_uk: `Види:
• Соняшниковий
• Акацієвий
• Різнотрав'я

Форми експорту:
• Бочки
• Фасований

Основні ринки:
ЄС, Німеччина, США

Особливості:
• Україна входить у топ світових експортерів
• Важливий аналіз на антибіотики`,
        desc_en: `Types:
• Sunflower
• Acacia
• Polyfloral

Export forms:
• Barrels
• Packaged

Main markets:
EU, Germany, USA

Features:
• Ukraine is among the top world exporters
• Antibiotic analysis is important`,
        desc_ru: `Виды:
• Подсолнечный
• Акациевый
• Разнотравье

Формы экспорта:
• Бочки
• Фасованный

Основные рынки:
ЕС, Германия, США

Особенности:
• Украина входит в топ мировых экспортеров
• Важен анализ на антибиотики`,
        desc_ar: `الأنواع:
• عباد الشمس
• أكاسيا
• متعدد الأزهار

أشكال التصدير:
• براميل
• معبأ

الأسواق الرئيسية:
الاتحاد الأوروبي، ألمانيا، الولايات المتحدة

الميزات:
• أوكرانيا من بين أكبر المصدرين في العالم
• تحليل المضادات الحيوية مهم`
    }
];

async function main() {
    console.log('🧹 Видаляю всі існуючі товари...\n');
    
    // Видалити всі товари
    const deleteResult = await prisma.product.deleteMany({});
    console.log(`✅ Видалено ${deleteResult.count} товарів\n`);

    console.log('📦 Створюю правильні товари...\n');

    // Отримати всі категорії для маппінгу
    const categories = await prisma.category.findMany();
    const categoryMap = new Map(categories.map(cat => [cat.slug, cat]));

    let created = 0;
    let errors = 0;

    for (const productData of PRODUCTS) {
        const category = categoryMap.get(productData.categorySlug);
        
        if (!category) {
            console.error(`❌ Категорія "${productData.categorySlug}" не знайдена для товару "${productData.name_uk}"`);
            errors++;
            continue;
        }

        try {
            await prisma.product.create({
                data: {
                    slug: productData.slug,
                    categoryId: category.id,
                    name_en: productData.name_en,
                    name_uk: productData.name_uk,
                    name_ru: productData.name_ru,
                    name_ar: productData.name_ar,
                    desc_en: productData.desc_en,
                    desc_uk: productData.desc_uk,
                    desc_ru: productData.desc_ru,
                    desc_ar: productData.desc_ar,
                    incoterms_en: [],
                    incoterms_uk: [],
                    incoterms_ru: [],
                    incoterms_ar: [],
                    certifications_en: [],
                    certifications_uk: [],
                    certifications_ru: [],
                    certifications_ar: [],
                }
            });
            console.log(`✅ Створено: ${productData.name_uk} (${productData.slug}) → ${category.name_uk}`);
            created++;
        } catch (error: any) {
            console.error(`❌ Помилка при створенні "${productData.name_uk}": ${error.message}`);
            errors++;
        }
    }

    console.log(`\n✅ Готово! Створено: ${created} товарів, помилок: ${errors}`);
}

main()
    .catch((e) => {
        console.error('❌ Критична помилка:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });



