import { Module } from '@nestjs/common';
import { PersonalInfoService } from './personal-info.service';
import { PersonalInfoController } from './personal-info.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { PersonalInfo, PersonalInfoSchema } from './personal-info.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: PersonalInfo.name, schema: PersonalInfoSchema }]),
  ],
  controllers: [PersonalInfoController],
  providers: [PersonalInfoService],
})
export class PersonalInfoModule { }
