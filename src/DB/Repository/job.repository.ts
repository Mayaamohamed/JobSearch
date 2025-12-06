import { Injectable } from "@nestjs/common";
import { BaseRepository } from "./base.repository";
import {  Job, JobType } from "../Models";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class JobRepository extends BaseRepository<JobType>{
       constructor(@InjectModel(Job.name) jobModel:Model<JobType>){
       super(jobModel)
    }
}