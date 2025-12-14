// lesson.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lesson } from './lesson.entity';
import { LessonService } from './lesson.service';
import { LessonController } from './lesson.controller';
import { Course } from '../course/course.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Lesson, Course])], // Register Lesson and Course repositories
  providers: [LessonService],
  controllers: [LessonController],
  exports: [LessonService], // optional, if other modules need to use LessonService
})
export class LessonModule {}
