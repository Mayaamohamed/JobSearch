import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
//import { Auth, AuthUser } from 'src/Common/Decorators/custom.decorator';
import { UserType } from '../DB/Models/User.model';
import { SystemRoles } from 'src/Common';
import { Types } from 'mongoose';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService:AuthService){}
    @Post('register')
   async register(
        @Body() body:object,
    ) {
      return  await this.authService.SignUp(body)
    }

    @Post('login')
    async login(
        @Body() body:object,
    ) {
        return await this.authService.Login(body)
    }
     @Post('confirmEmail')
    async confirmEmail(userid:Types.ObjectId,otp:string){
     return this.authService.confirmEmail(userid,otp)
    }
     @Post('forget-password')
    async forgetPassword(@Body() body: { email: string }) {
     const { email } = body;
    return this.authService.forgetPassword(email)
    }
    @Patch('reset-password')
    async resetPassword(userid:Types.ObjectId,@Body() body: {code: string; newPassword: string }) {
    const {  code, newPassword } = body;
    return this.authService.resetPassword(userid,code,newPassword)}

}