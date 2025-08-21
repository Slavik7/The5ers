import { Injectable, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private model: Model<UserDocument>) {}

  async create(name: string, email: string, password: string) {
    const exists = await this.model.findOne({ email }).lean();
    if (exists) throw new ConflictException('Email already registered');
    const passwordHash = await bcrypt.hash(password, 10);
    return new this.model({ name, email, passwordHash }).save();
  }

  findByEmail(email: string) {
    return this.model.findOne({ email });
  }

  findById(id: string) {
    return this.model.findById(id);
  }

  async verifyPassword(user: UserDocument, password: string) {
    return bcrypt.compare(password, user.passwordHash);
  }
}
