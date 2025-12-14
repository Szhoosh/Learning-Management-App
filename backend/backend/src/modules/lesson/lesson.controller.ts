import { Body, Controller, Delete, Get, Param, Patch, Post, ParseIntPipe, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import type { Express } from 'express';
import { LessonService } from './lesson.service';
import type { CreateLessonDto, UpdateLessonDto } from './lesson.service';

@Controller()
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Post('lesson')
  createLesson(@Body() dto: CreateLessonDto) {
    return this.lessonService.createLesson(dto);
  }

  @Get('course/:courseId/lessons')
  getLessons(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.lessonService.getLessonsByCourse(courseId);
  }

  @Get('lesson/:id')
  getLesson(@Param('id') id: string) {
    return this.lessonService.getLessonById(id);
  }

  @Patch('lesson/:id')
  updateLesson(@Param('id') id: string, @Body() dto: UpdateLessonDto) {
    return this.lessonService.updateLesson(id, dto);
  }

  @Post('lesson/:id/upload-pdf')
  @UseInterceptors(FileInterceptor('pdf', {
    storage: diskStorage({
      destination: './uploads/pdfs',
      filename: (req, file, cb) => {
        const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
        cb(null, `${randomName}${extname(file.originalname)}`);
      },
    }),
    fileFilter: (req, file, cb) => {
      if (!file.originalname.match(/\.(pdf)$/)) {
        return cb(new BadRequestException('Only PDF files are allowed!'), false);
      }
      cb(null, true);
    },
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  }))
  uploadPdf(@Param('id') id: string, @UploadedFile() file: any) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    const pdfUrl = `/uploads/pdfs/${file.filename}`;
    console.log('File uploaded successfully:', file.filename, 'PDF URL:', pdfUrl);
    return this.lessonService.updateLesson(id, { pdfUrl });
  }

  @Delete('lesson/:id')
  deleteLesson(@Param('id') id: string) {
    return this.lessonService.deleteLesson(id);
  }
}
