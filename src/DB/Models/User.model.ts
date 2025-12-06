
import { Schema,Prop, SchemaFactory, MongooseModule, Virtual } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
enum Gender{
    FEMALE='female',
    MALE='male'
}
enum Provider{
    GOOGLE='google',
    SYSTEM='system'
}
enum Role{
    ADMIN='admin',
    USER='user',
    HR='HR'
}
@Schema({timestamps:true,toObject:{virtuals:true},toJSON:{virtuals:true}})
export class User{
    @Prop({type:String,trim:true,lowercase:true})
    firstName:string;
    @Prop({type:String,trim:true,lowercase:true})
    lastName:string;
    @Virtual({
    get:function(){
        return `${this.firstName} ${this.lastName}`
    }
   }) 
   fullName:string;
    @Prop({type:String,
        index:{
            name:'indx_name',
            unique:true
        }
    })
    email:string;
    @Prop({type:String})
    password:string;
    @Prop({enum:Provider})
    provider:string;
    @Prop({enum:Gender})
    gender:string;
    @Prop({enum:Role,default:Role.ADMIN})
    role:string;
    @Prop({type:Boolean,default:false})
    isConfirmed:boolean;
    @Prop({type:String})
    mobileNumber:string;
    @Prop({type:Number,min:18})
    age:number;
    @Prop({type:[String]})
    OTP:string[]|null;
    @Prop({type:Number})
    otpExpires?:number|null;
    @Prop({type:String})
    profilePic:string;
    @Prop({type:String})
    coverPic:string;
    @Prop({type:Date})
    deletedAt:Date;
    @Prop({type:Date})
    bannedAt:Date;
    @Prop({type:Date})
    changeCredentialTime:Date;
    @Prop({type:Types.ObjectId,ref:'User'})
    updatedBy:Types.ObjectId
 
}
const UserSchema=SchemaFactory.createForClass(User);
//model
export const UserModel=MongooseModule.forFeature([{name:User.name,schema:UserSchema}])
//type
export type UserType=HydratedDocument<User>