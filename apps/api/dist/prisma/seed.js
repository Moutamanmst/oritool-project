"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const client_1 = require("@prisma/client");
const argon2 = __importStar(require("argon2"));
console.log("DATABASE_URL:", process.env.DATABASE_URL);
const prisma = new client_1.PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
});
async function main() {
    console.log('Start seeding ...');
    const passwordHash = await argon2.hash('password123');
    const admin = await prisma.user.upsert({
        where: { email: 'admin@holdingtrade.com' },
        update: {},
        create: {
            email: 'admin@holdingtrade.com',
            passwordHash,
            role: client_1.Role.ADMIN,
        },
    });
    const manager = await prisma.user.upsert({
        where: { email: 'manager@holdingtrade.com' },
        update: {},
        create: {
            email: 'manager@holdingtrade.com',
            passwordHash,
            role: client_1.Role.MANAGER,
        },
    });
    console.log({ admin, manager });
    const SEEDED_DATA = [
        {
            slug: 'grains',
            image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800',
            names: { en: 'Grains', uk: 'Зернові', ru: 'Зерновые', ar: 'حبوب' },
            desc: {
                en: 'Wheat, Corn, Barley, Soybeans.',
                uk: 'Пшениця, Кукурудза, Ячмінь, Соя.',
                ru: 'Пшеница, Кукуруза, Ячмень, Соя.',
                ar: 'قمح ، ذرة ، شعير ، فول صويا.'
            },
            children: [
                {
                    slug: 'wheat',
                    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Wheat', uk: 'Пшениця', ru: 'Пшеница', ar: 'قمح' },
                    desc: {
                        en: 'Types: Food (Soft, Hard), Feed. Export: Bulk, Bags. Markets: EU, Egypt, Turkey, Middle East, Africa.',
                        uk: 'Види: Продовольча (м\'яка, тверда), Фуражна. Експорт: Насипом, Мішки. Ринки: ЄС, Єгипет, Туреччина, Близький Схід, Африка.',
                        ru: 'Виды: Продовольственная (мягкая, твердая), Фуражная. Экспорт: Насыпью, В мешках. Рынки: ЕС, Египет, Турция, Ближний Восток, Африка.',
                        ar: 'الأنواع: طعام (لين، صلب)، علف. التصدير: سائب، أكياس. الأسواق: الاتحاد الأوروبي، مصر، تركيا، الشرق الأوسط، أفريقيا.'
                    },
                    subProducts: [
                        { name: { en: 'Milling Wheat', uk: 'Продовольча Пшениця', ru: 'Продовольственная Пшеница', ar: 'قمح الطحن' } },
                        { name: { en: 'Feed Wheat', uk: 'Фуражна Пшениця', ru: 'Фуражная Пшеница', ar: 'قمح العلف' } }
                    ]
                },
                {
                    slug: 'corn',
                    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Corn', uk: 'Кукурудза', ru: 'Кукуруза', ar: 'ذرة' },
                    desc: {
                        en: 'Usage: Animal Feed, Processing (Starch, Ethanol). Export: Bulk, Containers. Markets: EU, China, Spain, Italy, Egypt.',
                        uk: 'Призначення: Корми, Переробка (крохмаль, спирт). Експорт: Насипом, Контейнери. Ринки: ЄС, Китай, Іспанія, Італія, Єгипет.',
                        ru: 'Назначение: Корма, Переработка (крахмал, спирт). Экспорт: Насыпью, В контейнерах. Рынки: ЕС, Китай, Испания, Италия, Египет.',
                        ar: 'الاستخدام: علف حيواني، تصنيع (نشا، إيثانول). التصدير: سائب، حاويات. الأسواق: الاتحاد الأوروبي، الصين، إسبانيا، إيطاليا، مصر.'
                    },
                    subProducts: [
                        { name: { en: 'Yellow Corn', uk: 'Жовта Кукурудза', ru: 'Желтая Кукуруза', ar: 'ذرة صفراء' } }
                    ]
                },
                {
                    slug: 'barley',
                    image: 'https://images.unsplash.com/photo-1595855739886-f495d43e5365?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Barley', uk: 'Ячмінь', ru: 'Ячмень', ar: 'شعير' },
                    desc: {
                        en: 'Usage: Feed, Brewing. Export: Bulk. Markets: Saudi Arabia, China, Turkey. Features: Strict quality requirements.',
                        uk: 'Призначення: Кормовий, Пивоварний. Експорт: Насипом. Ринки: Саудівська Аравія, Китай, Туреччина.',
                        ru: 'Назначение: Кормовой, Пивоваренный. Экспорт: Насыпью. Рынки: Саудовская Аравия, Китай, Турция.',
                        ar: 'الاستخدام: علف، تخمير. التصدير: سائب. الأسواق: السعودية، الصين، تركيا.'
                    },
                    subProducts: [
                        { name: { en: 'Feed Barley', uk: 'Кормовий Ячмінь', ru: 'Кормовой Ячмень', ar: 'شعير العلف' } },
                        { name: { en: 'Malting Barley', uk: 'Пивоварний Ячмінь', ru: 'Пивоваренный Ячмень', ar: 'شعير التخمير' } }
                    ]
                },
                {
                    slug: 'soybeans',
                    image: 'https://images.unsplash.com/photo-1627916607164-7b95029a544a?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Soybeans & Products', uk: 'Соєві боби та продукти', ru: 'Соевые бобы и продукты', ar: 'فول الصويا ومنتجاته' },
                    desc: {
                        en: 'Products: Beans, Meal, Oil. Markets: EU, Turkey, Asia. Non-GMO soy is in high demand.',
                        uk: 'Продукти: Боби, Шрот, Олія. Ринки: ЄС, Туреччина, Азія. Попит на не-ГМО сою.',
                        ru: 'Продукция: Бобы, Шрот, Масло. Рынки: ЕС, Турция, Азия. Востребована не-ГМО соя.',
                        ar: 'المنتجات: حبوب، وجبة، زيت. الأسواق: الاتحاد الأوروبي، تركيا، آسيا. طلب مرتفع على الصويا غير المعدلة وراثياً.'
                    },
                    subProducts: [
                        { name: { en: 'Soybeans', uk: 'Соєві Боби', ru: 'Соевые Бобы', ar: 'فول الصويا' } },
                        { name: { en: 'Soybean Meal', uk: 'Соєвий Шрот', ru: 'Соевый Шрот', ar: 'وجبة فول الصويا' } }
                    ]
                }
            ]
        },
        {
            slug: 'oil',
            image: 'https://images.unsplash.com/photo-1620863073740-4bd0139b4b0e?auto=format&fit=crop&q=80&w=800',
            names: { en: 'Oil', uk: 'Олія', ru: 'Масло', ar: 'زيوت' },
            desc: {
                en: 'Sunflower and Rapeseed Oil.',
                uk: 'Соняшникова та ріпакова олія.',
                ru: 'Подсолнечное и рапсовое масло.',
                ar: 'زيت عباد الشمس وبذور اللفت.'
            },
            children: [
                {
                    slug: 'sunflower-oil',
                    image: 'https://images.unsplash.com/photo-1620863073740-4bd0139b4b0e?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Sunflower Oil', uk: 'Соняшникова олія', ru: 'Подсолнечное масло', ar: 'زيت عباد الشمس' },
                    desc: {
                        en: 'Types: Refined, Unrefined. Export: Bulk (Tankers), Bottles. Markets: India, China, EU, Middle East. Ukraine is a global leader.',
                        uk: 'Види: Рафінована, Нерафінована. Експорт: Наливом, Пляшки. Ринки: Індія, Китай, ЄС, Близький Схід.',
                        ru: 'Виды: Рафинированное, Нерафинированное. Экспорт: Наливом, Бутылки. Рынки: Индия, Китай, ЕС, Ближний Восток.',
                        ar: 'الأنواع: مكرر، غير مكرر. التصدير: سائب، زجاجات. الأسواق: الهند، الصين، الاتحاد الأوروبي، الشرق الأوسط.'
                    },
                    subProducts: [
                        { name: { en: 'Refined Sunflower Oil', uk: 'Рафінована Соняшникова Олія', ru: 'Рафинированное Подсолнечное Масло', ar: 'زيت عباد الشمس المكرر' } },
                        { name: { en: 'Crude Sunflower Oil', uk: 'Нерафінована Соняшникова Олія', ru: 'Нерафинированное Подсолнечное Масло', ar: 'زيت عباد الشمس الخام' } }
                    ]
                },
                {
                    slug: 'rapeseed-oil',
                    image: 'https://images.unsplash.com/photo-1558137623-ce933996c730?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Rapeseed Oil', uk: 'Ріпакова олія', ru: 'Рапсовое масло', ar: 'زيت بذور اللفت' },
                    desc: {
                        en: 'Usage: Food, Biodiesel. Export: Bulk, Flexitanks. Markets: EU (Germany, France, Poland). Stable demand.',
                        uk: 'Призначення: Харчова, Біодизель. Експорт: Наливом, Флексітанки. Ринки: ЄС (Німеччина, Франція, Польща).',
                        ru: 'Назначение: Пищевая, Биодизель. Экспорт: Наливом, Флекситанки. Рынки: ЕС (Германия, Франция, Польша).',
                        ar: 'الاستخدام: طعام، وقود حيوي. التصدير: سائب، خزانات مرنة. الأسواق: الاتحاد الأوروبي (ألمانيا، فرنسا، بولندا).'
                    },
                    subProducts: [
                        { name: { en: 'Rapeseed Oil', uk: 'Ріпакова Олія', ru: 'Рапсовое Масло', ar: 'زيت بذور اللفت' } }
                    ]
                }
            ]
        },
        {
            slug: 'farming-products',
            image: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&q=80&w=800',
            names: { en: 'Farming Products', uk: 'Фермерська продукція', ru: 'Фермерские продукты', ar: 'منتجات زراعية' },
            desc: {
                en: 'Poultry, Eggs, Honey.',
                uk: 'М\'ясо птиці, яйця, мед.',
                ru: 'Мясо птицы, яйца, мед.',
                ar: 'دواجن ، بيض ، عسل.'
            },
            children: [
                {
                    slug: 'poultry',
                    image: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Poultry Meat', uk: 'М\'ясо Птиці', ru: 'Мясо Птицы', ar: 'لحم دواجن' },
                    desc: {
                        en: 'Types: Chilled, Frozen. Markets: EU, Saudi Arabia, UAE. Strict veterinary requirements.',
                        uk: 'Види: Охолоджене, Заморожене. Ринки: ЄС, Саудівська Аравія, ОАЕ. Суворі ветеринарні вимоги.',
                        ru: 'Виды: Охлажденное, Замороженное. Рынки: ЕС, Саудовская Аравия, ОАЭ. Строгие ветеринарные требования.',
                        ar: 'الأنواع: مبرد، مجمد. الأسواق: الاتحاد الأوروبي، السعودية، الإمارات. متطلبات بيطرية صارمة.'
                    },
                    subProducts: [
                        { name: { en: 'Frozen Chicken', uk: 'Заморожена Курка', ru: 'Замороженная Курица', ar: 'دجاج مجمد' } }
                    ]
                },
                {
                    slug: 'eggs',
                    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Eggs', uk: 'Яйця', ru: 'Яйца', ar: 'بيض' },
                    desc: {
                        en: 'Forms: Table Eggs, Egg Powder. Markets: EU, Middle East. Powder is easier to export.',
                        uk: 'Форми: Столові яйця, Яєчний порошок. Ринки: ЄС, Близький Схід.',
                        ru: 'Формы: Столовые яйца, Яичный порошок. Рынки: ЕС, Ближний Восток.',
                        ar: 'الأشكال: بيض المائدة، مسحوق البيض. الأسواق: الاتحاد الأوروبي، الشرق الأوسط.'
                    },
                    subProducts: [
                        { name: { en: 'Table Eggs', uk: 'Столові Яйця', ru: 'Столовые Яйца', ar: 'بيض المائدة' } },
                        { name: { en: 'Egg Powder', uk: 'Яєчний Порошок', ru: 'Яичный Порошок', ar: 'مسحوق البيض' } }
                    ]
                },
                {
                    slug: 'honey',
                    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Honey', uk: 'Мед', ru: 'Мёд', ar: 'عسل' },
                    desc: {
                        en: 'Types: Sunflower, Acacia, Polyfloral. Export: Barrels, Jars. Markets: EU, Germany, USA. Antibiotic analysis required.',
                        uk: 'Види: Соняшниковий, Акацієвий, Різнотрав\'я. Експорт: Бочки, Банки. Ринки: ЄС, Німеччина, США.',
                        ru: 'Виды: Подсолнечный, Акациевый, Разнотравье. Экспорт: Бочки, Банки. Рынки: ЕС, Германия, США.',
                        ar: 'الأنواع: عباد الشمس، أكاسيا، متعدد الأزهار. التصدير: براميل، جرار. الأسواق: الاتحاد الأوروبي، ألمانيا، الولايات المتحدة.'
                    },
                    subProducts: [
                        { name: { en: 'Polyfloral Honey', uk: 'Мед Різнотрав\'я', ru: 'Мед Разнотравье', ar: 'عسل متعدد الأزهار' } },
                        { name: { en: 'Sunflower Honey', uk: 'Соняшниковий Мед', ru: 'Подсолнечный Мед', ar: 'عسل عباد الشمس' } }
                    ]
                }
            ]
        },
        {
            slug: 'grocery',
            image: 'https://images.unsplash.com/photo-1586558452329-a1b635489439?auto=format&fit=crop&q=80&w=800',
            names: { en: 'Grocery', uk: 'Бакалія', ru: 'Бакалея', ar: 'بقالة' },
            desc: {
                en: 'Flour, Sugar, Groats.',
                uk: 'Борошно, цукор, крупи.',
                ru: 'Мука, сахар, крупы.',
                ar: 'دقيق ، سكر ، حبوب.'
            },
            children: [
                {
                    slug: 'flour',
                    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Flour', uk: 'Борошно', ru: 'Мука', ar: 'دقيق' },
                    desc: {
                        en: 'Wheat and Corn Flour.',
                        uk: 'Пшеничне та кукурудзяне борошно.',
                        ru: 'Пшеничная и кукурузная мука.',
                        ar: 'دقيق القمح والذرة.'
                    },
                    subProducts: [
                        { name: { en: 'Wheat Flour', uk: 'Пшеничне Борошно', ru: 'Пшеничная Мука', ar: 'دقيق القمح' } },
                        { name: { en: 'Corn Flour', uk: 'Кукурудзяне Борошно', ru: 'Кукурузная Мука', ar: 'دقيق الذرة' } }
                    ]
                },
                {
                    slug: 'sugar',
                    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Sugar', uk: 'Цукор', ru: 'Сахар', ar: 'سكر' },
                    desc: {
                        en: 'Form: White Crystal, Bags. Markets: EU, Middle East. Origin certificates required.',
                        uk: 'Форма: Білий кристалічний, Мішки. Ринки: ЄС, Близький Схід. Потрібні сертифікати походження.',
                        ru: 'Форма: Белый кристалличекий, Мешки. Рынки: ЕС, Ближний Восток. Требуются сертификаты происхождения.',
                        ar: 'الشكل: كريستال أبيض، أكياس. الأسواق: الاتحاد الأوروبي، الشرق الأوسط. مطلوب شهادات المنشأ.'
                    },
                    subProducts: [
                        { name: { en: 'White Sugar (ICUMSA 45)', uk: 'Білий Цукор (ICUMSA 45)', ru: 'Белый Сахар (ICUMSA 45)', ar: 'سكر أبيض (ICUMSA 45)' } }
                    ]
                },
                {
                    slug: 'groats',
                    image: 'https://images.unsplash.com/photo-1565158204642-1e5f8f3c7e0c?auto=format&fit=crop&q=80&w=800',
                    names: { en: 'Groats', uk: 'Крупи', ru: 'Крупы', ar: 'حبوب' },
                    desc: {
                        en: 'Buckwheat, Oats, and other grains.',
                        uk: 'Гречка, овес та інші крупи.',
                        ru: 'Гречка, овес и другие крупы.',
                        ar: 'الحنطة السوداء ، الشوفان ، وحبوب أخرى.'
                    },
                    subProducts: [
                        { name: { en: 'Buckwheat', uk: 'Гречка', ru: 'Гречка', ar: 'الحنطة السوداء' } },
                        { name: { en: 'Oats', uk: 'Овес', ru: 'Овес', ar: 'شوفان' } }
                    ]
                }
            ]
        }
    ];
    async function seedCategory(item, parentId = null, sortOrder = 0) {
        const category = await prisma.category.upsert({
            where: { slug: item.slug },
            update: {
                name_en: item.names.en,
                name_uk: item.names.uk,
                name_ru: item.names.ru,
                name_ar: item.names.ar,
                image: item.image,
                parentId: parentId,
            },
            create: {
                slug: item.slug,
                sortOrder: sortOrder,
                parentId: parentId,
                name_en: item.names.en,
                name_uk: item.names.uk,
                name_ru: item.names.ru,
                name_ar: item.names.ar,
                image: item.image,
            },
        });
        if (item.subProducts) {
            for (const [subIndex, sub] of item.subProducts.entries()) {
                const productSlug = `${item.slug}-product-${subIndex + 1}`;
                await prisma.product.upsert({
                    where: { slug: productSlug },
                    update: {
                        name_en: sub.name.en,
                        name_uk: sub.name.uk,
                        name_ru: sub.name.ru,
                        name_ar: sub.name.ar,
                        desc_en: item.desc.en,
                        desc_uk: item.desc.uk,
                        desc_ru: item.desc.ru,
                        desc_ar: item.desc.ar,
                        categoryId: category.id,
                        images: [item.image],
                    },
                    create: {
                        slug: productSlug,
                        categoryId: category.id,
                        name_en: sub.name.en,
                        name_uk: sub.name.uk,
                        name_ru: sub.name.ru,
                        name_ar: sub.name.ar,
                        desc_en: item.desc.en,
                        desc_uk: item.desc.uk,
                        desc_ru: item.desc.ru,
                        desc_ar: item.desc.ar,
                        origin_en: 'Ukraine',
                        origin_uk: 'Україна',
                        origin_ru: 'Украина',
                        origin_ar: 'أوكرانيا',
                        moq_en: '20 MT',
                        moq_uk: '20 т',
                        moq_ru: '20 т',
                        moq_ar: '20 طن',
                        packaging_en: 'Bulk/Bags',
                        packaging_uk: 'Насипом/Мішки',
                        packaging_ru: 'Насыпью/Мешки',
                        packaging_ar: 'سائبة / أكياس',
                        incoterms_en: ['FOB', 'CIF', 'DDP'],
                        incoterms_uk: ['FOB', 'CIF', 'DDP'],
                        incoterms_ru: ['FOB', 'CIF', 'DDP'],
                        incoterms_ar: ['FOB', 'CIF', 'DDP'],
                        certifications_en: ['ISO', 'HACCP'],
                        certifications_uk: ['ISO', 'HACCP'],
                        certifications_ru: ['ISO', 'HACCP'],
                        certifications_ar: ['ISO', 'HACCP'],
                        images: [item.image],
                        isFeatured: false,
                    },
                });
            }
        }
        if (item.children) {
            for (const [childIndex, child] of item.children.entries()) {
                await seedCategory(child, category.id, childIndex);
            }
        }
    }
    for (const [index, item] of SEEDED_DATA.entries()) {
        await seedCategory(item, null, index);
    }
    for (let i = 0; i < 5; i++) {
        const slug = `news-${i + 1}`;
        await prisma.post.upsert({
            where: { slug },
            update: {},
            create: {
                slug,
                title_en: `Market Update #${i + 1}`,
                title_uk: `Оновлення ринку #${i + 1}`,
                title_ru: `Обновление рынка #${i + 1}`,
                title_ar: `تحديث السوق #${i + 1}`,
                content_en: "Global trends show positive growth...",
                status: "PUBLISHED",
                tags: ["Market", "Trends"],
                publishedAt: new Date(),
            }
        });
    }
    const pages = ['About Us', 'Logistics', 'Quality', 'Contact', 'Privacy'];
    for (const p of pages) {
        const slug = p.toLowerCase().replace(/ /g, '-');
        await prisma.page.upsert({
            where: { slug },
            update: {},
            create: {
                slug,
                title_en: p,
                title_uk: p,
                title_ru: p,
                title_ar: p,
            }
        });
    }
    console.log('Seeding finished.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map