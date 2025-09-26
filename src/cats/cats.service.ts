import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { Cat, CatDocument } from '../schemas/cat.schema';
import { InjectModel } from '@nestjs/mongoose';


@Injectable()
export class CatsService { 
  constructor(@InjectModel(Cat.name) private catModel : Model <CatDocument>) {}
   async create(name: string, age: number, breed: string): Promise<Cat> {
    const newCat = new this.catModel({ name, age, breed });
    return newCat.save();
  }
  async findAll(): Promise<Cat[]> {
    return this.catModel.find().exec();
  }
}
