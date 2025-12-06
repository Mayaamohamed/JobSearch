import { Injectable } from "@nestjs/common";
import { BaseRepository } from "./base.repository";
import {  Application, ApplicationType, } from "../Models";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class ApplicationRepository extends BaseRepository<ApplicationType>{
       constructor(@InjectModel(Application.name) applicationModel:Model<ApplicationType>){
       super(applicationModel)
    }
}