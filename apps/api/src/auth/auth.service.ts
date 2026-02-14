import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (user && await argon2.verify(user.passwordHash, pass)) {
            const { passwordHash, ...result } = user;
            return result;
        }
        return null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

    async refreshToken(token: string) {
        try {
            const decoded = this.jwtService.verify(token);
            const user = await this.prisma.user.findUnique({ where: { email: decoded.email } });
            if (!user) {
                throw new UnauthorizedException('User not found');
            }
            const payload = { email: user.email, sub: user.id, role: user.role };
            return {
                access_token: this.jwtService.sign(payload),
            };
        } catch (error) {
            throw new UnauthorizedException('Invalid or expired token');
        }
    }

    async createAdmin(email: string, password: string) {
        const hashedPassword = await argon2.hash(password);
        const user = await this.prisma.user.upsert({
            where: { email },
            update: {
                passwordHash: hashedPassword,
                role: 'ADMIN',
                isActive: true,
            },
            create: {
                email,
                passwordHash: hashedPassword,
                role: 'ADMIN',
                isActive: true,
            },
        });
        return { success: true, email: user.email };
    }
}
