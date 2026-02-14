"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    const posts = [
        {
            slug: 'global-trade-trends-2025',
            status: 'PUBLISHED',
            tags: ['Торгівля', 'Тренди', '2025'],
            title_en: 'Global Trade Trends 2025',
            title_uk: 'Глобальні Тренди Торгівлі 2025',
            title_ru: 'Глобальные Тренды Торговли 2025',
            title_ar: 'اتجاهات التجارة العالمية 2025',
            content_en: 'The global trade landscape is evolving rapidly in 2025. New opportunities emerge as markets become more interconnected. Holding Trade Group is at the forefront of these changes, helping businesses navigate the complexities of international trade.',
            content_uk: 'Глобальний торговий ландшафт швидко змінюється у 2025 році. Нові можливості з\'являються, оскільки ринки стають більш взаємопов\'язаними. Holding Trade Group знаходиться на передовій цих змін, допомагаючи бізнесам орієнтуватися в складностях міжнародної торгівлі.',
            content_ru: 'Глобальный торговый ландшафт быстро меняется в 2025 году. Новые возможности появляются, поскольку рынки становятся более взаимосвязанными. Holding Trade Group находится на передовой этих изменений, помогая бизнесам ориентироваться в сложностях международной торговли.',
            content_ar: 'مشهد التجارة العالمية يتطور بسرعة في عام 2025. تظهر فرص جديدة مع زيادة ترابط الأسواق. Holding Trade Group في طليعة هذه التغييرات، مما يساعد الشركات على التنقل في تعقيدات التجارة الدولية.',
            publishedAt: new Date('2025-01-15'),
        },
        {
            slug: 'quality-certification-importance',
            status: 'PUBLISHED',
            tags: ['Якість', 'Сертифікація', 'Стандарти'],
            title_en: 'The Importance of Quality Certification in International Trade',
            title_uk: 'Важливість Сертифікації Якості в Міжнародній Торгівлі',
            title_ru: 'Важность Сертификации Качества в Международной Торговле',
            title_ar: 'أهمية شهادات الجودة في التجارة الدولية',
            content_en: 'Quality certifications like ISO 9001, Halal, and Organic are crucial for building trust in international trade. They ensure that products meet the highest standards and comply with regulations across different markets.',
            content_uk: 'Сертифікації якості, такі як ISO 9001, Халяль та Органік, мають вирішальне значення для побудови довіри в міжнародній торгівлі. Вони гарантують, що продукти відповідають найвищим стандартам та відповідають нормативним вимогам на різних ринках.',
            content_ru: 'Сертификации качества, такие как ISO 9001, Халяль и Органик, имеют решающее значение для построения доверия в международной торговле. Они гарантируют, что продукты соответствуют высочайшим стандартам и соответствуют нормативным требованиям на разных рынках.',
            content_ar: 'شهادات الجودة مثل ISO 9001 والحلال والعضوية ضرورية لبناء الثقة في التجارة الدولية. إنها تضمن أن المنتجات تلبي أعلى المعايير وتتوافق مع اللوائح عبر الأسواق المختلفة.',
            publishedAt: new Date('2025-01-20'),
        },
    ];
    for (const post of posts) {
        await prisma.post.upsert({
            where: { slug: post.slug },
            update: post,
            create: post,
        });
        console.log(`✅ Post created/updated: ${post.slug}`);
    }
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=add-posts.js.map