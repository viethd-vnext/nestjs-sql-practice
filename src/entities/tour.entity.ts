import slugify from 'slugify';
import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate } from 'typeorm';

@Entity()
export class Tour {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false, unique: true, length: 40 })
  name: string;

  @Column({ nullable: true })
  slug: string;

  @Column({ nullable: false })
  duration: number;

  @Column({ nullable: false })
  maxGroupSize: number;

  @Column({
    type: 'enum',
    enum: ['easy', 'medium', 'difficult'],
    nullable: false
  })
  difficulty: 'easy' | 'medium' | 'difficult';

  @Column({ type: 'float', default: 4.5 })
  ratingsAverage: number;

  @Column({ type: 'int', default: 0 })
  ratingQuantity: number;

  @Column({ type: 'float', nullable: false })
  price: number;

  @Column({ type: 'float', nullable: true })
  priceDiscount: number;

  @Column({ nullable: false, length: 255 })
  summary: string;

  @Column({ nullable: true, length: 1000 })
  description: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', select: false })
  createdAt: Date;

  @Column("simple-array", { nullable: true })
  startDates: Date[];

  @Column({ default: false })
  secret: boolean;

  get discountedPrice(): number {
    return this.priceDiscount ? this.price - this.priceDiscount : this.price;
  }
  get durationWeeks(): number {
    return this.duration /7
  }
  @BeforeInsert()
  @BeforeUpdate()
  setSlug() {
    if (this.name) {
        this.slug = slugify(this.name, {lower: true})
    }
  }
  
}

