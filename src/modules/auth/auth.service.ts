import { BadRequestException, Injectable } from '@nestjs/common';
import { LoginAuthDto } from './dto/login-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {

  constructor(private userService: UserService, private jwtService: JwtService,) { }

  async login(loginDto: LoginAuthDto) {
    const user = await this.userService.findByEmail(loginDto?.email);
    if (!user) throw new BadRequestException('Invalid credentials');
    const verifyPassword = await argon2.verify(user.password, loginDto.password);
    if (!verifyPassword) throw new BadRequestException('Invalid credentials');

    const payload = { sub: user._id };
    return {
      accessToken: this.jwtService.sign(payload),
    };
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
