import { Injectable } from '@nestjs/common';
import { CreatePersonalInfoDto } from './dto/personal-info.dto';
import { InjectModel } from '@nestjs/mongoose';
import { PersonalInfo } from './personal-info.schema';
import { Model } from 'mongoose';

@Injectable()
export class PersonalInfoService {
    constructor(@InjectModel(PersonalInfo.name) private personalInfoModel: Model<PersonalInfo>,) { }

    async create(personalInfoDto: CreatePersonalInfoDto) {
        const personalInfo = await this.personalInfoModel.create(personalInfoDto);
        return personalInfo;
    }
}
