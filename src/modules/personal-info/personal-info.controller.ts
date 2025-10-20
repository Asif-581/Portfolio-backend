import { Body, Controller, Post } from '@nestjs/common';
import { PersonalInfoService } from './personal-info.service';
import { CreatePersonalInfoDto } from './dto/personal-info.dto';

@Controller('personal-info')
export class PersonalInfoController {
  constructor(private readonly personalInfoService: PersonalInfoService) { }

  @Post()
  async create(@Body() personalInfoDto: CreatePersonalInfoDto) {
    const personalInfo = await this.personalInfoService.create(personalInfoDto);
    return personalInfo;
  }
}
