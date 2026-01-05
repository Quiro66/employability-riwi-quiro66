import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('vacancies')
export class Vacancy {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column()
    company: string;

    @Column()
    location: string;

    @Column()
    technologies: string;

    @Column()
    seniority: string;

    @Column()
    softSkills: string;

    @Column({
        type: 'enum',
        enum: ['remote', 'onsite', 'hybrid'],
        default: 'remote',
    })
    modality: string;

    @Column('decimal', { precision: 10, scale: 2 })
    salary: number;

    @Column('int')
    maxSlots: number;

    @Column({ default: true })
    isActive: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
