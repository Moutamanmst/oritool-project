
import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@holding.com';
    const password = 'admin123';

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
        console.log('User not found');
        return;
    }

    console.log('User found:', user.email);
    console.log('Role:', user.role);

    const isValid = await argon2.verify(user.passwordHash, password);
    console.log('Password valid:', isValid);

    if (!isValid) {
        console.log('Updating password...');
        const hashedPassword = await argon2.hash(password);
        await prisma.user.update({
            where: { email },
            data: { passwordHash: hashedPassword }
        });
        console.log('Password updated.');

        const isValidNow = await argon2.verify(hashedPassword, password);
        console.log('Password valid now:', isValidNow);
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
