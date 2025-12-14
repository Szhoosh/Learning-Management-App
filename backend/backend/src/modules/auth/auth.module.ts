import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { User } from '../users/users.entity';
import { RolesGuard } from './role.guard';
import { AuthGuard } from './jwt-auth.guard';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports:[TypeOrmModule.forFeature([User]), JwtModule.register({
      secret: process.env.JWT_SECRET ,
      signOptions: { expiresIn: '1d' },
    })
],
    controllers:[AuthController],
    providers: [AuthService, RolesGuard, AuthGuard],

    exports:[AuthService, RolesGuard, AuthGuard, JwtModule],
})

export class AuthModule{}
