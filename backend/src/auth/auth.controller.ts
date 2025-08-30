import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signup')
  async signup(@Body() body: { username: string; password: string }) {
    console.log('Signup request:', body);
    return this.authService.signup(body.username, body.password);
  }

  @Post('/login')
  async login(@Body() body: { username: string; password: string }) {
    console.log('Login request:', body);
    return this.authService.login(body.username, body.password);
  }
}
