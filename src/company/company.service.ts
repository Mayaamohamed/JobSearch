import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { CompanyType, UserType } from 'src/DB/Models';
import { CompanyRepository } from 'src/DB/Repository';

@Injectable()
export class CompanyService {
    constructor(private readonly companyRepository:CompanyRepository){}
// add company 
async addCompany(body:Object){
    const{companyName, description, industry, companyEmail, address, numberOfEmployees, legalAttachment, createdBy, HRS}:Partial<CompanyType>=body;
    const exists=await this.companyRepository.findOneDocument({$or:[{companyEmail},{companyName}]})
    if (exists) {
     if (exists.companyEmail === companyEmail) throw new ConflictException("Email already exists");
     if (exists.companyName === companyName) throw new ConflictException("Company name already exists");
    }
   return await this.companyRepository.createDocument({companyName, description, industry, companyEmail, address, numberOfEmployees, legalAttachment, createdBy, HRS,  deletedAt: null,  bannedAt: null,   approvedByAdmin: false})
}
// approve company by admin
async approveCompany(companyId:Types.ObjectId, user:Partial<UserType>) {
  if (user.role !== "admin") {
    throw new ForbiddenException("Only admin can approve companies");
  }
  return await this.companyRepository.updateDocument(
    { _id: companyId },
    { approvedByAdmin: true }
  );
}
// update company
async updateCompany(companyId: Types.ObjectId, body: any,   user: { _id: Types.ObjectId }) {
  const company = await this.companyRepository.findOneDocument({_id: companyId});
  if (!company) throw new NotFoundException("Company not found");
  if (company.createdBy.toString() !== user._id.toString()) {
    throw new ForbiddenException("You are not allowed to update this company");
  }
  delete body.legalAttachment;
  return await this.companyRepository.updateDocument({_id: companyId}, body);
}
// soft delete
async deleteCompany(companyId:Types.ObjectId,user: Partial<UserType>){
 const company = await this.companyRepository.findOneDocument({ _id: companyId });
  if (!company) throw new NotFoundException('Company not found');

  const isOwner = company.createdBy.toString() !== user._id!.toString();
  const isAdmin = user.role === 'admin';

  if (!isOwner && !isAdmin) {
    throw new ForbiddenException('You are not allowed to delete this company');
  }
  return await this.companyRepository.updateDocument(
    { _id: companyId },
    { deletedAt: new Date()}
  );
}
// get specific company with related jobs
async getCompany(companyId:Types.ObjectId){
 const companyData = await this.companyRepository.findOneDocument(
    { _id: companyId, deletedAt: null },  {},
    { populate: { path: 'jobs', select: 'jobTittle jobDescription jobLocation' } }
);
if (!companyData) throw new NotFoundException('Company not found');
return companyData;
}
// search for company by its name
async searchForCompanyName(companyname:string){
 const companyData = await this.companyRepository.findOneDocument(
    { companyName: companyname, deletedAt: null },  {},
    { populate: { path: 'jobs', select: 'jobTittle jobDescription jobLocation' } }
);
if (!companyData) throw new NotFoundException('Company not found');
return companyData;
}
}