import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './course.entity';
import { ILike, Repository } from 'typeorm';
import { Lesson } from '../lesson/lesson.entity';
import { User, UserRole } from '../users/users.entity';

export interface CreateCourseDto {
  title: string;
  description: string;
  details: string;
  thumbnailURL: string;
  instructorId: string; 
}

export interface UpdateCourseDto {
  title?: string;
  description?: string;
  details?: string;
  thumbnailURL?: string;
}


@Injectable()
export class CourseService {
    constructor(
        @InjectRepository(Course) private readonly courseRepo:Repository<Course>,
        @InjectRepository(Lesson) private readonly lessonRepo:Repository<Lesson>,
        @InjectRepository(User) private readonly userRepo:Repository<User>
    ){}

    async getAllCourses(){
        return await this.courseRepo.find({
            relations: ['instructor'],
        });
    }    

    async getCoursesByInstructor(instructorId: string) {
        return await this.courseRepo.find({
            where: { instructor: { id: instructorId } },
            relations: ['instructor'],
        });
    }

    async getCoursesByStudent(studentId: string) {
        return await this.courseRepo
          .createQueryBuilder('course')
          .leftJoinAndSelect('course.instructor', 'instructor')
          .leftJoinAndSelect('course.students', 'student')
          .where('student.id = :studentId', { studentId })
          .getMany();
    }

    async searchCourse(courseName:string){
        return await this.courseRepo.find({
            where:{
                title: ILike(`%${courseName}%`)
            }
        })
    }
    async getCourseByID(id:number){
        return await this.courseRepo.findOne({
            where: { id },
            relations: ['instructor', 'lessons', 'students'],
        })
    }
    async createCourse(dto: CreateCourseDto) {
        const instructor = await this.userRepo.findOneBy({ 
            id: dto.instructorId, 
            role: UserRole.INSTRUCTOR 
        });

        if (!instructor) throw new Error('Instructor not found');

        const course = this.courseRepo.create({
            title: dto.title,
            description: dto.description,
            details: dto.details,
            thumbnailURL: dto.thumbnailURL,
            instructor: instructor, // pass the full User entity
            students: [],           // initially empty
        });

        return this.courseRepo.save(course);
    }

    async updateCourse(id: number, dto: UpdateCourseDto) {
        const course = await this.courseRepo.findOne({
            where: { id },
            relations: ['instructor'],
        });
        if (!course) throw new NotFoundException('Course not found');
        Object.assign(course, dto);
        return this.courseRepo.save(course);
    }

    async deleteCourse(id: number) {
        const course = await this.courseRepo.findOneBy({ id });
        if (!course) throw new NotFoundException('Course not found');
        return this.courseRepo.remove(course);
    }

    async enrollStudent(courseId: number, studentId: string) {
        const course = await this.courseRepo.findOne({
            where: { id: courseId },
            relations: ['students'],
        });
        if (!course) throw new NotFoundException('Course not found');

        const student = await this.userRepo.findOneBy({ id: studentId, role: UserRole.STUDENT });
        if (!student) throw new BadRequestException('Student not found or not a student role');

        const alreadyEnrolled = course.students?.some((s) => s.id === studentId);
        if (alreadyEnrolled) return course;

        course.students = [...(course.students || []), student];
        return this.courseRepo.save(course);
    }
}
