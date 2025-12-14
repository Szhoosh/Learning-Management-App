import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {User} from  './users.entity'
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo:Repository<User>,
    ){};

    

    async findAll(){
        return this.userRepo.find()
    }

    async deleteUser(id:string){
        return  this.userRepo.delete(id)
    }

    
    async getProfile(id: string) {
        const user = await this.userRepo.findOneBy({ id });
        if (!user) throw new Error('User not found');
        return user;
    }

}
