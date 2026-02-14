import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class LeadsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.LeadCreateInput): Prisma.Prisma__LeadClient<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.LeadStatus;
        name: string;
        email: string | null;
        company: string | null;
        phone: string | null;
        country: string | null;
        message: string | null;
        productInterest: string | null;
        notes: string | null;
        assignedToId: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, Prisma.PrismaClientOptions>;
    findAll(): Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.LeadStatus;
        name: string;
        email: string | null;
        company: string | null;
        phone: string | null;
        country: string | null;
        message: string | null;
        productInterest: string | null;
        notes: string | null;
        assignedToId: string | null;
    }[]>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.LeadStatus;
        name: string;
        email: string | null;
        company: string | null;
        phone: string | null;
        country: string | null;
        message: string | null;
        productInterest: string | null;
        notes: string | null;
        assignedToId: string | null;
    }>;
}
