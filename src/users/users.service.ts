import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { UsersModule } from './users.module';
import { Model } from 'mongoose';
import { user } from './user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(user.name) private readonly userRepo:Model<user>
  ){}
 async create(createUserDto) {
   return await this.userRepo.create(createUserDto);
  }

  async login(user) {
  const userInDb = await this.userRepo.findOne({
      email: user.email 
  }).select('+password');
  console.log(userInDb);

  if (!userInDb) {
    throw new BadRequestException("user yoki password hato");
  }


  if(userInDb?.password!==user.password ) throw new BadRequestException("Login yoki pasword hato")

  
}

  findAll() {
    return this.userRepo.find();
  }

  findOne(id: string) {
    return this.userRepo.findById(id).exec();
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.userRepo.updateOne({id},updateUserDto);
  }

  remove(id: number) {
    return this.userRepo.deleteOne({_id:id});
  }
}
