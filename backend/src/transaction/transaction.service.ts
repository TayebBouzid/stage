import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Transaction } from '../models/transaction.model';

@Injectable()
export class TransactionService {
  constructor(
    @InjectModel(Transaction)
    private readonly transactionModel: typeof Transaction,
  ) {}

  async create(data: Partial<Transaction>): Promise<Transaction> {
    const { userId, montant, type, categorie, date } = data;

    if (!userId || !montant || !type || !categorie || !date) {
      throw new BadRequestException('Missing required fields for transaction creation');
    }

    return this.transactionModel.create(data);
  }

  async findAll(userId: number): Promise<Transaction[]> {
    return this.transactionModel.findAll({ where: { userId } });
  }

  async findOne(id: number, userId: number): Promise<Transaction> {
    const transaction = await this.transactionModel.findOne({ where: { id, userId } });
    if (!transaction) throw new NotFoundException('Transaction not found');
    return transaction;
  }

  async update(id: number, data: Partial<Transaction>, userId: number): Promise<Transaction> {
    const transaction = await this.findOne(id, userId);
    return transaction.update(data);
  }

  async remove(id: number, userId: number): Promise<void> {
    const transaction = await this.findOne(id, userId);
    await transaction.destroy();
  }
}
