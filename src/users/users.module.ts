import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { user, UserSchema } from './user.schema';

@Module({
  imports:[MongooseModule.forFeature([{name:user.name,schema:UserSchema}])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
