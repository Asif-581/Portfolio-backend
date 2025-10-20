import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/register.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';
import * as argon2 from 'argon2';

@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<User>,) { }

    async findByEmail(email: string): Promise<User | null> {
        return this.userModel.findOne({ email }).exec();
    }
    async create(createUser: CreateUserDto) {
        //Check if user already exist
        let existingUser = await this.userModel.findOne({ email: createUser?.email });
        if (existingUser) throw new BadRequestException('User already exist');

        //Hased the user password
        const hasedPassword = await argon2.hash(createUser.password);

        //Create user
        let user = {
            ...createUser,
            password: hasedPassword
        }
        user = (await this.userModel.create(user)).toObject();
        delete user?.password;
        return user
    }
}
