import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../models/user.model';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User) private userModel: typeof User,
    private jwtService: JwtService,
  ) {}

  // Signup with username, email and password
  async signup(username: string, email: string, password: string) {
    const existingByUsername = await this.userModel.findOne({ where: { username } });
    if (existingByUsername) {
      throw new ConflictException('Username already exists');
    }
    const existingByEmail = await this.userModel.findOne({ where: { email } });
    if (existingByEmail) {
      throw new ConflictException('Email already exists');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userModel.build({ username, email, password: hashedPassword } as User);
    await user.save();
    return { id: user.id, username: user.username, email: user.email };
  }

  // Validate credentials using email
  async validateUserByEmail(email: string, password: string) {
    const user = await this.userModel.findOne({ where: { email } });
    if (user && await bcrypt.compare(password, user.password)) {
      return user;
    }
    return null;
  }

  // Login using email and password
  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ where: { email } });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const matches = await bcrypt.compare(password, user.password);
    if (!matches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { username: user.username, sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
      username: user.username,
      email: user.email,
    };
  }
}
