import { PrismaService } from '../prisma/prisma.service';
export declare class SettingsService {
    private prisma;
    constructor(prisma: PrismaService);
    getSettings(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        logoUrl: string | null;
    }>;
    updateSettings(data: {
        logoUrl?: string | null;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        logoUrl: string | null;
    }>;
}
