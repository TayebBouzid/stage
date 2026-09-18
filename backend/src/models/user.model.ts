import { Column, Model, Table, HasMany } from 'sequelize-typescript';
import { Transaction } from './transaction.model';

@Table({ tableName: 'users' })
export class User extends Model<User> {
  @Column({
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  })
  id: number;

  @Column({
    allowNull: false,
    unique: true,
  })
  username: string;

  @Column({
    allowNull: false,
    unique: true,
  })
  email: string;

  @Column({
    allowNull: false,
  })
  password: string;

  // ✅ Relation: 1 User -> Many Transactions
  @HasMany(() => Transaction)
  transactions: Transaction[];
}
