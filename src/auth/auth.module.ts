import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserRepository } from 'src/DB/Repository/user.repository';
import { User, UserModel } from 'src/DB/Models/User.model';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthGuard, CryptoService, MailService, TokenService } from 'src/Common';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [UserModel],
  controllers: [AuthController],
  providers:[UserRepository,AuthService,TokenService,JwtService,MailService,CryptoService,AuthGuard],
   exports: [AuthService, UserRepository, AuthGuard,TokenService]
})
export class AuthModule {

}