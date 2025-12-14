import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../users/create-user.dto';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/users.entity';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async createAccount(userdata: CreateUserDto) {
    // Hash the password before saving
    userdata.password = await bcrypt.hash(userdata.password, 10);
    const user = this.userRepo.create(userdata);
    console.log('Created a User');
    return this.userRepo.save(user);
  }

  async login(userdata: CreateUserDto) {
    const user = await this.userRepo.findOne({
      where: { name: userdata.name },
    });

    if (!user) {
      return { message: 'UserNotFound' };
    }

    const isMatch = await bcrypt.compare(userdata.password, user.password);
    if (!isMatch) {
      return { message: 'PasswordIncorrect' };
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error('JWT_SECRET must be defined in environment variables');
    }

    const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: '1h' });

    return {
      message: 'Login Successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
      }
    };
  }
}
