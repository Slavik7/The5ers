import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { PortfolioService } from '../portfolio/portfolio.service';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    private jwt: JwtService,
    private portfolios: PortfolioService
  ) {}

  async register(name: string, email: string, password: string) {
    const user = await this.users.create(name, email, password);
    await this.portfolios.ensureForUser(user.id);
    return this.issueToken(user.id, user.email, user.name);
  }

  async login(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await this.users.verifyPassword(user, password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    return this.issueToken(user.id, user.email, user.name);
  }

  private issueToken(sub: string, email: string, name: string) {
    const payload = { sub, email, name };
    return {
      access_token: this.jwt.sign(payload),
      user: { id: sub, email, name },
    };
  }
}
