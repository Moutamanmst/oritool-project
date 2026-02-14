import { Controller, Post, Body, Get, UseGuards, Delete, Param } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { Prisma } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('leads')
export class LeadsController {
    constructor(private readonly leadsService: LeadsService) { }

    @Post()
    create(@Body() createLeadDto: { name: string; email?: string; message?: string; phone: string; productInterest?: string }) {
        return this.leadsService.create({
            name: createLeadDto.name,
            email: createLeadDto.email,
            message: createLeadDto.message,
            phone: createLeadDto.phone,
            productInterest: createLeadDto.productInterest,
        });
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    findAll() {
        return this.leadsService.findAll();
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    remove(@Param('id') id: string) {
        return this.leadsService.remove(id);
    }
}
