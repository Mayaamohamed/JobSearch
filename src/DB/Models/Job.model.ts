import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

enum Location{
    ONSITE='onsite',
    REMOTELY='remotely',
    HYBRID='hybrid'
}
enum WorkingTime{
    PART_TIME='part-time',
    FULL_TIME='full-time'
}
enum SeniorityLevel{
    JUNIOR='junior',
    MID_LEVEL='mid-level',
    SENIOR='senior',
    TEAM_LEAD='team-lead',
    CTO='cto'
}
@Schema({timestamps:true})
export class Job{
    @Prop({type:String})
    jobTittle:string;
    @Prop({enum:Location,default:Location.ONSITE})
    jobLocation:string;
    @Prop({type:String})
    jobDescription:string;
    @Prop({enum:WorkingTime})
    workingTime:string;
    @Prop({enum:SeniorityLevel})
    seniorityLevel:string;
    @Prop({type:[String]})
    technicalSkills:string[];
    @Prop({type:[String]})
    softSkills:string[];
    @Prop({type:Boolean})
    closed:boolean;
    @Prop({type:Types.ObjectId,ref:'Company'})
    companyId:Types.ObjectId;
// addedBy 
    @Prop({type:Types.ObjectId,ref:'User'})
    addedBy:Types.ObjectId; //hr
// updated By
    @Prop({type:Types.ObjectId,ref:'User'})
    updatedBy:Types.ObjectId; //hr
    
}
const JobSchema=SchemaFactory.createForClass(Job);
//model
export const JobModel=MongooseModule.forFeature([{name:Job.name,schema:JobSchema}])
//type
export type JobType=HydratedDocument<Job>