import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthService } from './auth/auth.service';
import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';
import { CompanyService } from './company/company.service';
import { CompanyController } from './company/company.controller';
import { CompanyModule } from './company/company.module';
import { JobService } from './job/job.service';
import { JobController } from './job/job.controller';
import { JobModule } from './job/job.module';

@Module({
  imports: [ ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.DB_URL as string), AuthModule, CompanyModule, JobModule],
  controllers: [AppController, AuthController, CompanyController, JobController],
 providers: [AppService,CompanyService, JobService],
})
export class AppModule {}
console.log('MONGO_URI:', process.env.DB_URL);
