import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards,Query } from '@nestjs/common';
import {  Types } from 'mongoose';
import { AuthGuard } from 'src/Common/Guards';
import { JobService } from './job.service';
import { SystemRoles } from 'src/Common';
import { Auth, AuthUser } from 'src/Common/Decorators';
@Controller('job')
@UseGuards(AuthGuard)
export class JobController {
    constructor(private readonly jobService:JobService){}
      @Post()
  async addJob(
    @Body() body: any,
   @AuthUser() user: any
  ) {
    return this.jobService.addJob(body, user._Id);
  }
    @Patch(":jobId")
  async updateJob(
    @Param("jobId") jobId: Types.ObjectId,
    @AuthUser() user: any,
    @Body() body: any
  ) {
    return this.jobService.updateJob(jobId, user._Id, body);
  }
    @Delete(":jobId")
  async deleteJob(
    @Param("jobId") jobId: Types.ObjectId,
    @AuthUser() user: any
  ) {
    return this.jobService.deleteJob(jobId, user._Id);
  }
    @Get()
  async getJobs(
      @Query()
    query: {
      companyId?: string;
      companyName?: string;
      skip?: number;
      limit?: number;
      sortBy?: string;
    }
  ) {
    return this.jobService.getJobs(query);
  }
  @Get("filter")
  async getFilteredJobs(
    @Query()
    query: {
      workingTime?: string;
      jobLocation?: string;
      seniorityLevel?: string;
      jobTitle?: string;
      technicalSkills?: string[];
      skip?: number;
      limit?: number;
      sortBy?: string;
    }
  ) {
    return this.jobService.getFilteredJobs(query);
  }
  @Get(":jobId/applications")
  async getApplicationsForJob(
    @Param("jobId") jobId: Types.ObjectId,
   @AuthUser() user: any,
    @Query() query: { skip?: number; limit?: number; sortBy?: string }
  ) {
    return this.jobService.getApplicationsForJob(jobId, user._Id, query);
  }
  @Post(":jobId/apply")
  @Auth([SystemRoles.USER])
  async applyToJob(
    @Param("jobId") jobId: Types.ObjectId,
    @AuthUser() user: any,
    @Body("userCV") userCV: string
  ) {
    return this.jobService.applyToJob(jobId, user._Id, userCV);
  }
}



