import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class LeadsService {
    constructor(private prisma: PrismaService) { }

    create(data: Prisma.LeadCreateInput) {
        return this.prisma.lead.create({
            data,
        });
    }

    findAll() {
        return this.prisma.lead.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async remove(id: string) {
        try {
            return await this.prisma.lead.delete({
                where: { id },
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    throw new NotFoundException(`Lead with id ${id} not found`);
                }
            }
            throw error;
        }
    }
}
