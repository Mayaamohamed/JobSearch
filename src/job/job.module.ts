import { Module } from '@nestjs/common';
import { ApplicationModel, CompanyModel, JobModel, UserModel } from 'src/DB/Models';
import { CompanyRepository, JobRepository, UserRepository } from 'src/DB/Repository';
import { JobService } from './job.service';
import { JobController } from './job.controller';
import { ApplicationRepository } from 'src/DB/Repository/application.repository';
import { MailService, TokenService } from 'src/Common';
import { JwtService, TokenExpiredError } from '@nestjs/jwt';

@Module({
    imports:[JobModel,UserModel,CompanyModel,ApplicationModel],
    providers:[UserRepository,JobRepository,CompanyRepository,JobService,ApplicationRepository,JwtService,TokenService],
    controllers:[JobController],
    exports:[JobRepository,ApplicationRepository]
})
export class JobModule {}
