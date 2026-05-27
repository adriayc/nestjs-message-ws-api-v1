import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('text')
  fullName!: string;

  @Column('text', { unique: true })
  email!: string;

  @Column('text', {
    select: false, // Exclude password from query results by default
  })
  password!: string;

  @Column('bool', { default: true })
  isActive!: boolean;

  @Column('text', { array: true, default: ['user'] })
  roles!: string[];
}
