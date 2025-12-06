import { Injectable } from "@nestjs/common";
import { BaseRepository } from "./base.repository";
import { Company, CompanyType } from "../Models";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class CompanyRepository extends BaseRepository<CompanyType>{
       constructor(@InjectModel(Company.name) comapnyModel:Model<CompanyType>){
       super(comapnyModel)
    }
}