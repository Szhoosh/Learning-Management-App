import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity';
import { UsersService } from './users.service';
import { UserController } from './users.controller';
import { CourseModule } from '../course/course.module';
import { LessonModule } from '../lesson/lesson.module';
import { AuthModule } from '../auth/auth.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    forwardRef(() => CourseModule),
    forwardRef(() => LessonModule),
    AuthModule
  ],
  providers: [UsersService],
  controllers: [UserController],
  exports: [UsersService],
})
export class UserModule {}
