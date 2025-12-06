import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
enum Status{
    PENDING='pending',
    ACCEPTED='accepted',
    VIEWED='viewed'
}
@Schema({timestamps:true})
export class Application{
    @Prop({type:Types.ObjectId,ref:'Job'})
    jobId:Types.ObjectId;
    @Prop({type:Types.ObjectId,ref:'User'})
    applierId:Types.ObjectId;
    @Prop({type:String})
    userCV:string; // mustbe pdf
    @Prop({enum:Status,default:Status.VIEWED})
    status:string;
}
const ApplicationSchema=SchemaFactory.createForClass(Application);
//model
export const ApplicationModel=MongooseModule.forFeature([{name:Application.name,schema:ApplicationSchema}])
//type
export type ApplicationType=HydratedDocument<Application>