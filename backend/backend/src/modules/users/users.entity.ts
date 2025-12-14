import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany } from 'typeorm';
import { Course } from '../course/course.entity';

export enum UserRole {
    STUDENT = "student",
    INSTRUCTOR = 'instructor',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: "enum", enum: UserRole, default: UserRole.STUDENT })
    role: UserRole;

    @Column({ length: 100 })
    name: string;   

    @Column({ length: 200 })
    password: string;

    // Courses the user instructs (if role is INSTRUCTOR)
    @OneToMany(() => Course, (course) => course.instructor)
    instructedCourses: Course[];

    // Courses the user is enrolled in (if role is STUDENT)
    @ManyToMany(() => Course, (course) => course.students)
    enrolledCourses: Course[];
    
}
