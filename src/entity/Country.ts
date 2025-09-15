import { Field, ObjectType, Int } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, BaseEntity } from "typeorm";

@ObjectType()
@Entity()
export class Country extends BaseEntity {
  @Field(() => Int)
    @PrimaryGeneratedColumn()
    id!: number;

  @Field()
    @Column({ unique: true })
    code!: string;

  @Field()
    @Column()
    name!: string;

  @Field()
    @Column()
    emoji!: string;

  @Field()
    @Column()
    continent!: string;
}
