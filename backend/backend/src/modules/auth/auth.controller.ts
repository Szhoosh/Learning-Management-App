import { Controller, Post, Body, Get} from '@nestjs/common';
import { AuthService } from './auth.service'
import { CreateUserDto } from '../users/create-user.dto';


@Controller('auth')
export class AuthController {
    constructor(private readonly authSerivice:AuthService){}

    @Post('signup')
    signUp(@Body() userdata: CreateUserDto){
        return this.authSerivice.createAccount(userdata);
    }

    @Post('login')
    logIntoAccount(@Body() userdata: CreateUserDto){
        return this.authSerivice.login(userdata);
    }
}
