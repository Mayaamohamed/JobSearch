import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UserType } from '../DB/Models/User.model';
import { compareHash, CryptoService, generateHash, MailService } from 'src/Common';
import {TokenService} from 'src/Common';
import { UserRepository } from 'src/DB/Repository';
import { Types } from 'mongoose';
@Injectable()
export class AuthService {
    constructor(private readonly userRepository:UserRepository,private readonly tokenService:TokenService,private readonly mailService:MailService,private readonly cryptoService:CryptoService){}
   async SignUp(body:object){
    const{firstName,lastName,email,password,age,gender,mobileNumber}:Partial<UserType>=body
    const isEmailAlreadyExist=await this.userRepository.findOneDocument({email})
    if(isEmailAlreadyExist) throw new ConflictException('Email already exist')
    const hashPassword=generateHash(password as string)
    const encryptedPhonenumber=this.cryptoService.encrypt(mobileNumber as string)
    const user=await this.userRepository.createDocument({
    firstName,lastName,email,password:hashPassword,age,gender,mobileNumber:encryptedPhonenumber,isConfirmed:false
    })
 const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = Date.now() + 10 * 60 * 1000;

   await this.userRepository.updateDocument(
  { _id: user._id },
  { 
    $push: { OTP: { code: otp, expiresIn: otpExpiry, type: 'confirmEmail' } } 
  }
);
    await this.mailService.sendVerificationEmail(user.email,otp); 
    return { message: 'OTP has been sent to your email' };
    }

   async Login(body:Object){
    const {email,password}:Partial<UserType>=body
    const user=await this.userRepository.findOneDocument({email})
    if(!user) throw new NotFoundException('User Not Found')
    const comparedPassword=compareHash (password as string,user.password)
     if(!comparedPassword) throw new UnauthorizedException('Invalid credentaials')
    const accesstoken=this.tokenService.generateToken({_id:user._id},{secret:process.env.JWT_SECRET as string,expiresIn:'1h'})
     return accesstoken   
     }

    async confirmEmail(userId: Types.ObjectId, otpCode: string) {
    const user = await this.userRepository.findOneDocument({ _id: userId });
    if (!user) throw new NotFoundException("User not found");

    const otpEntry = (user.OTP as any[])?.find(
        (otp) => otp.code === otpCode && otp.expiresIn > Date.now()
    );

    if (!otpEntry) throw new BadRequestException("Invalid or expired OTP");
    await this.userRepository.updateDocument(
        { _id: userId },
        { 
            isConfirmed: true,
            $pull: { OTP: { code: otpCode } }
        }
    );
    return { message: "Email confirmed successfully" };
    }
    async forgetPassword(email: string) {
    const user = await this.userRepository.findOneDocument({ email });
    if (!user) throw new NotFoundException("User not found");

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = Date.now() + 10 * 60 * 1000;

    await this.userRepository.updateDocument(
        { _id: user._id },
        { 
            $push: { OTP: { code: otp, expiresIn: otpExpiry, type: 'resetPassword' } } 
        }
    );

    await this.mailService.sendVerificationEmail(user.email, otp);
    return { message: "OTP for password reset has been sent to your email" };
    }

    async resetPassword(userId: Types.ObjectId, otpCode: string, newPassword: string) {
    const user = await this.userRepository.findOneDocument({ _id: userId });
    if (!user) throw new NotFoundException("User not found");

    const otpEntry = (user.OTP as any[])?.find(
        (otp) => otp.code === otpCode && otp.expiresIn > Date.now() && otp.type === "resetPassword"
    );

    if (!otpEntry) throw new BadRequestException("Invalid or expired OTP");

    const hashedPassword = generateHash(newPassword);

    await this.userRepository.updateDocument(
        { _id: userId },
        { 
            password: hashedPassword,
            $pull: { OTP: { code: otpCode } }
        }
    );

    return { message: "Password has been reset successfully" };
    }

    }
 