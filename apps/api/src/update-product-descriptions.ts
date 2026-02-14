
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const PRODUCTS_DATA = [
    {
        slug: 'wheat', // Category Slug to match products in
        namePartial: 'Wheat', // Match name like "Wheat"
        desc_uk: `Види:
• Продовольча (м’яка, тверда)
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
• Food (soft, hard)
• Fodder

Export forms:
• Bulk
• In bags / big-bags

Main markets:
EU, Egypt, Turkey, Middle East, Africa

Features:
• Quality certificates and phytosanitary documents required
• Price depends on protein and gluten content`
    },
    {
        slug: 'corn',
        namePartial: 'Corn',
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
• Grain moisture is important`
    },
    {
        slug: 'barley',
        namePartial: 'Barley',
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
• Malting

Export forms:
• Bulk

Main markets:
Saudi Arabia, China, Turkey

Features:
• Malting barley is more expensive
• Strict quality requirements`
    },
    {
        slug: 'sunflower-oil',
        namePartial: 'Sunflower Oil',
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
• Bulk (tankers)
• Bottles, jerry cans

Main markets:
India, China, EU, Middle East

Features:
• Ukraine is a world leader
• High margins`
    },
    {
        slug: 'rapeseed-oil',
        namePartial: 'Rapeseed Oil',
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
• Bulk
• Jerry cans

Main markets:
EU (Germany, France, Poland)

Features:
• Stable demand
• Often exported for energy`
    },
    {
        slug: 'soybeans',
        namePartial: 'Soybeans',
        desc_uk: `Види продукції:
• Соєві боби
• Соєвий шрот
• Соєва олія

Основні ринки:
ЄС, Туреччина, Азія

Особливості:
• Затребувана не-ГМО соя
• Добре підходить для глибокої переробки`,
        desc_en: `Products:
• Soybeans
• Soybean meal
• Soybean oil

Main markets:
EU, Turkey, Asia

Features:
• Non-GMO soy is in demand
• Good for deep processing`
    },
    {
        slug: 'sugar',
        namePartial: 'Sugar',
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
• Dependent on quotas
• Certificates of origin required`
    },
    {
        slug: 'flour-groats',
        namePartial: 'Wheat Flour', // Specific to one, might need to apply to all in cat? Let's apply to ALL in category for now if partial matches
        desc_uk: `Види:
• Пшеничне борошно
• Кукурудзяне
• Гречка, овес

Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`,
        desc_en: `Types:
• Wheat flour
• Corn flour
• Buckwheat, oats

Export forms:
• Bags
• Consumer packaging

Main markets:
EU, Africa, Middle East

Features:
• Higher value added
• Brand and packaging are important`
    },
    {
        slug: 'poultry',
        namePartial: 'Poultry',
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
• High export potential`
    },
    {
        slug: 'eggs',
        namePartial: 'Eggs',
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
• Powder is easier to export`
    },
    {
        slug: 'honey',
        namePartial: 'Honey',
        desc_uk: `Види:
• Соняшниковий
• Акацієвий
• Різнотрав’я

Форми експорту:
• Бочки
• Фасований

Основні ринки:
ЄС, Німеччина, США

Особливості:
• Україна входить у топ світових експортерів
• Важливий аналіз на антибіотики`,
        desc_en: `Types:
• Sunflower, Acacia, Polyfloral

Export forms:
• Barrels
• Packaged

Main markets:
EU, Germany, USA

Features:
• Ukraine is a top global exporter
• Antibiotic analysis is important`
    }
];

async function main() {
    try {
        for (const pd of PRODUCTS_DATA) {
            // Find category first
            const cat = await prisma.category.findUnique({ where: { slug: pd.slug } });
            if (!cat) {
                console.log(`Skipping ${pd.slug} - Category not found`);
                continue;
            }

            // Find products in this category (or just update all of them if generic)
            // Or try to match name.
            // Let's update ALL products in this subcategory with this description, 
            // as the user's prompt implies these descriptions apply to the commodity type represented by the category.
            const { count } = await prisma.product.updateMany({
                where: {
                    categoryId: cat.id
                },
                data: {
                    desc_uk: pd.desc_uk,
                    desc_en: pd.desc_en,
                    desc_ru: pd.desc_en, // Fallback
                    desc_ar: pd.desc_en  // Fallback
                }
            });

            console.log(`Updated ${count} products in '${pd.slug}' with new descriptions.`);
        }

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
