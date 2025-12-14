import {Controller, Get, Post, Body, Delete, Param, Res} from '@nestjs/common'
import {UsersService} from "./users.service"
import { CreateUserDto } from './create-user.dto';

import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/role.guard';
import { Roles } from '../auth/role.decorators';

@Controller('user')
export class UserController {

    constructor(private readonly usersService: UsersService){}

   
    @Get('all')
    getAllUsers(){
        return this.usersService.findAll();
    }

    // @UseGuards(AuthGuard, RolesGuard)
    // @Roles('instructor')
    // @Roles('student')
    // @Delete('delete/:id')
    deleteUserById(@Param('id') id:string){
        this.usersService.deleteUser(id);
    }

    // @UseGuards(AuthGuard, RolesGuard)
    // @Roles('instructor')
    // @Roles('student')
    @Get('profile/:id')
    getProfile(@Param('id') id: string ){
        return this.usersService.getProfile(id);
    }
    
}