import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { compareSync } from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async signIn(username: string, pass: string): Promise<any> {
    const item = await this.userService.findByUsername(username);
    if (!item) {
      throw new UnauthorizedException();
    }
    const { dataValues: user } = item;
    if (!compareSync(pass, user.password)) {
      throw new UnauthorizedException();
    }

    const payload = { id: user.id, username: user.username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async register(username: string, password: string): Promise<any> {
    const item = await this.userService.findByUsername(username);
    if (item) {
      throw new BadRequestException(
        'This username has already been registered',
      );
    }

    return this.userService.create({
      username,
      password,
    });
  }
}
