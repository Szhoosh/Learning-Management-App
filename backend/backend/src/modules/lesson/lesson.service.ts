import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from './lesson.entity';
import { Course } from '../course/course.entity';

export interface CreateLessonDto {
  title: string;
  description?: string;
  duration?: number;
  videoUrl?: string;
  pdfUrl?: string;
  courseId: number;
}

export interface UpdateLessonDto {
  title?: string;
  description?: string;
  duration?: number;
  videoUrl?: string;
  pdfUrl?: string;
}

@Injectable()
export class LessonService {
  constructor(
    @InjectRepository(Lesson) private readonly lessonRepo: Repository<Lesson>,
    @InjectRepository(Course) private readonly courseRepo: Repository<Course>,
  ) {}

  // Create a new lesson for a course
  async createLesson(dto: CreateLessonDto) {
    const course = await this.courseRepo.findOneBy({ id: dto.courseId });
    if (!course) throw new NotFoundException('Course not found');

    const lesson = this.lessonRepo.create({
      title: dto.title,
      description: dto.description,
      duration: dto.duration,
      videoUrl: dto.videoUrl,
      pdfUrl: dto.pdfUrl,
      course,
    });

    return this.lessonRepo.save(lesson);
  }

  // Get all lessons for a course
  async getLessonsByCourse(courseId: number) {
    const lessons = await this.lessonRepo.find({
      where: { course: { id: courseId } },
      order: { createdAt: 'ASC' },
    });
    return lessons;
  }

  // Get a single lesson by ID
  async getLessonById(id: string) {
    const lesson = await this.lessonRepo.findOne({
      where: { id },
      relations: ['course'],
    });
    if (!lesson) throw new NotFoundException('Lesson not found');
    return lesson;
  }

  // Update a lesson
  async updateLesson(id: string, dto: UpdateLessonDto) {
    const lesson = await this.getLessonById(id);
    Object.assign(lesson, dto);
    return this.lessonRepo.save(lesson);
  }

  // Delete a lesson
  async deleteLesson(id: string) {
    const lesson = await this.getLessonById(id);
    return this.lessonRepo.remove(lesson);
  }
}
