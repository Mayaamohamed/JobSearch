import { Module } from '@nestjs/common';
import { CompanyModel, UserModel } from 'src/DB/Models';
import { CompanyController } from './company.controller';
import { CompanyRepository, UserRepository } from 'src/DB/Repository';
import { CompanyService } from './company.service';
import { TokenService } from 'src/Common';
import { JwtService } from '@nestjs/jwt';

@Module({
    imports:[CompanyModel,UserModel],
    controllers:[CompanyController],
    providers:[CompanyRepository,CompanyService,TokenService,JwtService,UserRepository],
    exports:[CompanyRepository]
})
export class CompanyModule {}
