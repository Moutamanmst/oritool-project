import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    validateUser(email: string, pass: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
    }>;
    refreshToken(token: string): Promise<{
        access_token: string;
    }>;
    createAdmin(email: string, password: string): Promise<{
        success: boolean;
        email: string;
    }>;
}
