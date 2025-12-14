import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './course.entity';
import { Lesson } from '../lesson/lesson.entity';
import { User } from '../users/users.entity';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';
import { UserModule } from '../users/users.module';
import { LessonModule } from '../lesson/lesson.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Course, Lesson, User]),
    forwardRef(() => UserModule),
    forwardRef(() => LessonModule),
    AuthModule
  ],
  providers: [CourseService],
  controllers: [CourseController],
  exports: [CourseService],
})
export class CourseModule {}
