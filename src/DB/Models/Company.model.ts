import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

@Schema({timestamps:true,toObject:{virtuals:true},toJSON:{virtuals:true}})
export class Company{
    @Prop({type:String,
        index:{
            name:'indx_company_name',
            unique:[true,'name already exists'] },trim:true,lowercase:true}
    )
    companyName:string;
    @Prop({type:String,trim:true,lowercase:true})
    description:string;
    @Prop({type:String,trim:true,lowercase:true})
    industry:string;
    @Prop({type:String,
        index:{
            name:'indx_company_mail',
            unique:[true,'Email already exists']
        }}
    )
    companyEmail:string;
    @Prop({type:String})
    address:string;
    @Prop({type:Date})
    deletedAt:Date|null;
    @Prop({type:Date})
    bannedAt:Date|null;
    @Prop({type:Boolean,default:false})
    approvedByAdmin:boolean;
    @Prop({type:String})
    logo:string;
    @Prop({type:String})
    coverPic:string;
    @Prop({type:Number,min:11,max:20})
    numberOfEmployees:number;
    @Prop({type:String})
    legalAttachment:string;
    @Prop({type:Types.ObjectId,ref:'User'})
    createdBy:Types.ObjectId
    @Prop({type:[Types.ObjectId],ref:'User'})
    HRS:Types.ObjectId[]   //hr
}
 const CompanySchema=SchemaFactory.createForClass(Company);
//model
export const CompanyModel=MongooseModule.forFeature([{name:Company.name,schema:CompanySchema}])
//type
export type CompanyType=HydratedDocument<Company>