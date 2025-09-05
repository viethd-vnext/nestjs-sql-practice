import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: false })
    name: string;

    @Column({ nullable: false, unique: true })
    email: string;

    @Column({ nullable: true })
    photo: string;

    @Column({
        type: 'enum',
        enum: ['user', 'guide', 'lead-guide', 'admin'],
        default: 'user'
    })
    role: 'user' | 'guide' | 'lead-guide' | 'admin';

    @Column({ nullable: false, select: false })
    password: string;

    @Column({ nullable: false, select: false })
    passwordConfirm: string;

    @Column({ type: 'timestamp', nullable: true })
    passwordChangedAt: Date;

    @Column({ nullable: true })
    passwordResetToken: string;

    @Column({ type: 'timestamp', nullable: true })
    passwordResetExpires: Date;

    @Column({ default: true, select: false })
    active: boolean;
}