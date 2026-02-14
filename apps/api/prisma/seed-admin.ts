import { PrismaClient, Role } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@holding.com';
    const password = 'admin123';
    const hashedPassword = await argon2.hash(password);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            passwordHash: hashedPassword,
            role: Role.ADMIN,
            isActive: true,
        },
        create: {
            email,
            passwordHash: hashedPassword,
            role: Role.ADMIN,
            isActive: true,
        },
    });

    console.log({ user });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
