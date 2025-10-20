import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/register.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post()
  async Create(@Body() CreateUser: CreateUserDto) {
    const user = await this.userService.create(CreateUser);
    return user
  }

}
