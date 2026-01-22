import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column("decimal", { precision: 10, scale: 2 })
  price!: number;

  @Column()
  image!: string;

  @Column()
  category!: string;

  @Column("text")
  description!: string;

  @Column({ type: "text", nullable: true })
  badge!: string | null;
}
