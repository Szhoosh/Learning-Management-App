import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, OneToMany } from 'typeorm';
import { User, UserRole } from '../users/users.entity';
import { Lesson } from '../lesson/lesson.entity';

@Entity()
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column()
    details: string;

    @Column()
    thumbnailURL: string;

    // relation to instructor (many courses to one instructor)
    @ManyToOne(() => User, user => user.instructedCourses)
    instructor: User;

    @ManyToMany(() => User, user => user.enrolledCourses)
    @JoinTable()
    students: User[];

    @OneToMany(() => Lesson, lesson => lesson.course)
    lessons: Lesson[];
}
