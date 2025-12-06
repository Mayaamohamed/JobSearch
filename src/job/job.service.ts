import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { MailService } from 'src/Common';
import { JobType } from 'src/DB/Models';
import { CompanyRepository, JobRepository } from 'src/DB/Repository';
import { ApplicationRepository } from 'src/DB/Repository/application.repository';

@Injectable()
export class JobService {
    constructor(private readonly jobRepository:JobRepository,private readonly companyRepository:CompanyRepository,private readonly applicationRepository:ApplicationRepository){}
    async addJob(body:Object,userid:Types.ObjectId){
        const{jobTittle,jobLocation,jobDescription,workingTime,seniorityLevel,technicalSkills,softSkills,companyId}:Partial<JobType>=body;
        const company=await this.companyRepository.findOneDocument({_id:companyId})
        if(!company) throw new NotFoundException('company not found')
         const isOwner = company.createdBy.toString() === userid.toString();
         const isHR = company.HRS.some(
             (hrId) => hrId.toString() === userid.toString()
         );

       if (!isOwner && !isHR) {
         throw new ForbiddenException('Only owner or HR can add jobs');
         }
  
    const newjob=  await this.jobRepository.createDocument({jobTittle,jobLocation,jobDescription,workingTime,seniorityLevel,technicalSkills,softSkills,closed:false,companyId,addedBy:userid})
    await this.companyRepository.updateDocument(
     { _id: companyId },
    { $push: { jobs: newjob._id } }
    );
    }
    async updateJob(jobId:Types.ObjectId,userid:Types.ObjectId,body:Object){
     const IsjobExists=await this.jobRepository.findOneDocument({_id:jobId})
     if(!IsjobExists) throw new NotFoundException('job not found')
    const isOwner=IsjobExists.addedBy.toString()===userid.toString();
    if(!isOwner) throw new ForbiddenException('Only owner can update jobs');
    await this.jobRepository.updateDocument({_id:jobId},body)
    }
    async deleteJob(jobId:Types.ObjectId,userid:Types.ObjectId){
    const IsjobExists=await this.jobRepository.findOneDocument({_id:jobId})
    if(!IsjobExists) throw new NotFoundException('job not found')
    const isHr=await this.companyRepository.findOneDocument({ _id: IsjobExists.companyId,HRS: { $in: [userid] } })
    if(!isHr) throw new ForbiddenException('Only  HR can delete jobs');
    await this.jobRepository.deleteDocument({_id:jobId})
    }
    async getJobs(
    query: {
        companyId?: string,
        companyName?: string,
        skip?: number,
        limit?: number,
        sortBy?: string
    }
) {
    let filter: any = {};
    if (query.companyName) {
        const company = await this.companyRepository.findOneDocument({ companyName: query.companyName });
        if (!company) throw new NotFoundException('Company not found');
        filter.companyId = company._id;
    }
    if (query.companyId) {
        filter.companyId = query.companyId;
    }
    const skip = query.skip || 0;
    const limit = query.limit || 10;
    const sortBy = query.sortBy || '-createdAt'; 
    const totalCount = await this.jobRepository.findDocument(filter);
    const jobs = await this.jobRepository.findDocument(
        filter,
        {}, 
        { skip, limit, sort: sortBy }
    );
    return {
        totalCount: totalCount.length,
        jobs
    };
    }
    async getFilteredJobs(query: {
    workingTime?: string,
    jobLocation?: string,
    seniorityLevel?: string,
    jobTitle?: string,
    technicalSkills?: string[], // لو حابة تبحثي عن أكثر من skill
    skip?: number,
    limit?: number,
    sortBy?: string
}) {
    const filter: any = {};

    if (query.workingTime) filter.workingTime = query.workingTime;
    if (query.jobLocation) filter.jobLocation = query.jobLocation;
    if (query.seniorityLevel) filter.seniorityLevel = query.seniorityLevel;
    if (query.jobTitle) filter.jobTittle = { $regex: query.jobTitle, $options: 'i' }; // بحث جزئي case-insensitive
    if (query.technicalSkills?.length) filter.technicalSkills = { $in: query.technicalSkills };
   const skip = query.skip || 0;
    const limit = query.limit || 10;
    const sortBy = query.sortBy || '-createdAt'; 
    const totalCount = await this.jobRepository.findDocument(filter);
    const jobs = await this.jobRepository.findDocument(
        filter,
        {}, 
        { skip, limit, sort: sortBy }
    );
    return {
        totalCount: totalCount.length,
        jobs
    };
    }
    async getApplicationsForJob(
    jobId: Types.ObjectId,
    userId: Types.ObjectId,
    query: { skip?: number; limit?: number; sortBy?: string }
){
    const job=await this.jobRepository.findOneDocument({_id:jobId})
     if (!job) throw new NotFoundException('Job not found');

    const company = await this.companyRepository.findOneDocument({
        _id: job.companyId,
        $or: [
            { createdBy: userId },         
            { HRS: { $in: [userId] } }    
        ]
    });

    if (!company) throw new ForbiddenException('You are not allowed to view applications');
    const skip = query.skip || 0;
    const limit = query.limit || 10;
    const sortBy = query.sortBy || '-createdAt';
    const filters = { jobId };
    const applications = await this.applicationRepository.findWithPopulate(
    filters,
    { path: "applierId", model: "User", select: "-password -__v" }, // populate user
    skip,
    limit,
    sortBy
  );
   const total = await this.applicationRepository.countDocuments(filters);

  return {
    total,
    skip,
    limit,
    data: applications
  };
    }
   async applyToJob(jobId:Types.ObjectId,userId:Types.ObjectId,userCV:string){

  const job = await this.jobRepository.findOneDocument({ _id: jobId });
  if (!job) throw new NotFoundException("Job not found");
     const alreadyApplied = await this.applicationRepository.findOneDocument({
    jobId,
    applierId: userId,
  });

  if (alreadyApplied) {
    throw new ConflictException("You already applied to this job");
  }

  const application = await this.applicationRepository.createDocument({
    jobId,
    applierId: userId,
    userCV,
    status: "pending",
  });
  return application;
   }
   async acceptOrReject(jobId:Types.ObjectId,userId:Types.ObjectId,status:string){
    const job = await this.jobRepository.findOneDocument({ _id: jobId });
    if (!job) throw new NotFoundException("Job not found");
    // if userid=addedby 
    // change status if its accepted or rejected
    // send email to applier id to useremail 

   }
}


