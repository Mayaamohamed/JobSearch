import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

@Schema({timestamps:true})
export class Chat{
    @Prop({type:Types.ObjectId,ref:'User',required:true})
    senderId:Types.ObjectId; // hr
    @Prop({type:Types.ObjectId,ref:'User',required:true})
    recieverId:Types.ObjectId;
    @Prop({
    type:[
    {
      message: { type: String, required: true },
      senderId: { type: Types.ObjectId, ref: 'User', required: true }
    }
    ],
    default: [],
   })
   messages: {
     message: string;
     senderId: Types.ObjectId;
   }[];

}
const ChatSchema=SchemaFactory.createForClass(Chat);
//model
export const ChatModel=MongooseModule.forFeature([{name:Chat.name,schema:ChatSchema}])
//type
export type ChatType=HydratedDocument<Chat>