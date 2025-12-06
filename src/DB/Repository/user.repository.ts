import { Injectable } from "@nestjs/common";
import { BaseRepository } from "./base.repository";
import { User, UserType } from "../Models";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class UserRepository extends BaseRepository<UserType>{
       constructor(@InjectModel(User.name) userModel:Model<UserType>){
       super(userModel)
    }
}