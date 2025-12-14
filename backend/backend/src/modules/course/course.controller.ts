import { Controller, Post,  Param, Body, Get, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import {CourseService} from './course.service'
import type {CreateCourseDto, UpdateCourseDto} from './course.service'
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/role.guard';
import { Roles } from '../auth/role.decorators';


@Controller('course')
export class CourseController {
    constructor(private readonly courseService:CourseService){}

    @Get('/courses')
    GetAllCourses(){
        return this.courseService.getAllCourses();
    }

    @Get('/instructor/:id')
    GetCoursesByInstructor(@Param('id') id: string) {
        return this.courseService.getCoursesByInstructor(id);
    }
    
    @Get('/student/:id')
    GetCoursesByStudent(@Param('id') id: string) {
        return this.courseService.getCoursesByStudent(id);
    }

    @Post('search/:name')
    SearchCourse(@Param() name:string){
        return this.courseService.searchCourse(name);
    }

    // @UseGuards(AuthGuard, RolesGuard)
    // @Roles('instructor')
    @Post('create')
    CreateCourse(@Body() dto:CreateCourseDto){
        return this.courseService.createCourse(dto)
    }

    @Post(':id/enroll/:studentId')
    EnrollStudent(
        @Param('id', ParseIntPipe) id: number,
        @Param('studentId') studentId: string,
    ) {
        return this.courseService.enrollStudent(id, studentId);
    }

    @Post(':id/enroll')
    EnrollSelf(
        @Param('id', ParseIntPipe) id: number,
        @Body('studentId') studentId: string,
    ) {
        if (!studentId) {
            throw new Error('studentId is required');
        }
        return this.courseService.enrollStudent(id, studentId);
    }

    @Patch(':id')
    UpdateCourse(
        @Param('id', ParseIntPipe) id:number,
        @Body() dto: UpdateCourseDto
    ){
        return this.courseService.updateCourse(id, dto);
    }

    @Delete(':id')
    DeleteCourse(@Param('id', ParseIntPipe) id:number){
        return this.courseService.deleteCourse(id);
    }

    @Get('details/:id')
    GetCourseByID(@Param('id', ParseIntPipe) id:number){
        return this.courseService.getCourseByID(id)
    }


}
