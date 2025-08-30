import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';
import { User } from './user.model';

@Table
export class Transaction extends Model {
  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  montant: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  type: string; // 'depense' | 'revenu'

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  categorie: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  date: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  note: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;
}
