import {
  Controller, Post, Get, Put, Delete,
  Param, Body, UseGuards, Req
} from '@nestjs/common';
import { Request } from 'express';
import { TransactionService } from './transaction.service';
import { Transaction } from '../models/transaction.model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post()
  async create(@Body() data: Partial<Transaction>, @Req() req: Request) {
    const userId = (req.user as any)?.userId;
    return this.transactionService.create({ ...data, userId });
  }

  @Get()
  findAll(@Req() req: Request) {
    const userId = (req.user as any)?.userId;
    return this.transactionService.findAll(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: number, @Req() req: Request) {
    const userId = (req.user as any)?.userId;
    return this.transactionService.findOne(id, userId);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Transaction>, @Req() req: Request) {
    const userId = (req.user as any)?.userId;
    return this.transactionService.update(id, data, userId);
  }

  @Delete(':id')
  delete(@Param('id') id: number, @Req() req: Request) {
    const userId = (req.user as any)?.userId;
    return this.transactionService.remove(id, userId);
  }
}
