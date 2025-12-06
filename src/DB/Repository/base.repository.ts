import { Injectable } from "@nestjs/common";
import { FilterQuery, Model, ProjectionType, QueryOptions, UpdateQuery } from "mongoose";


@Injectable()
export abstract class BaseRepository<T>{
    constructor(private readonly model:Model<T>){}
       async createDocument(document:Partial<T>){
        return this.model.create(document)
       } 
       async findDocument(filters:FilterQuery<T>,project?:ProjectionType<T>,options?:QueryOptions<T>):Promise<T[]>{
        return this.model.find(filters,project,options)
       }
       async findOneDocument(filters:FilterQuery<T>,project?:ProjectionType<T>,options?:QueryOptions<T>):Promise<T|null>{
        return this.model.findOne(filters,project,options)
       }
        
       async updateDocument(filters:FilterQuery<T>,update:UpdateQuery<T>):Promise<T|null>{
         return this.model.findOneAndUpdate(filters, update, { new: true });
       }
       async deleteDocument(filters: FilterQuery<T>): Promise<T | null> {
        return this.model.findOneAndDelete(filters);
      }
      async countDocuments(filters: FilterQuery<T>): Promise<number> {
        return this.model.countDocuments(filters);
      }
      async findWithPopulate(
    filters: FilterQuery<T>,
    populateOptions?: any,           
    skip?: number,
    limit?: number,
    sort?: any
): Promise<T[]> {
    let query = this.model.find(filters);

    // populate
    if (populateOptions) {
        query = query.populate(populateOptions);
    }

    // pagination
    if (skip) query = query.skip(skip);
    if (limit) query = query.limit(limit);

    // sorting
    if (sort) query = query.sort(sort);
    return query.lean().exec() as Promise<T[]>; 
  }

      }