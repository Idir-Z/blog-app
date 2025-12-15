import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { GraphService } from 'src/graph/graph.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly graphService: GraphService,
  ) {}

  async create(data): Promise<User> {
    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = new this.userModel({
      email: data.email,
      username: data.username,
      passwordHash,
    });
    await this.graphService.createUserNode(user.id);
    return user.save();
  }

  findAll() {
    return this.userModel.find().select('-passwordHash');
  }

  findOne(id: string) {
    return this.userModel.findById(id).select('-passwordHash');
  }

  findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }

  async update(id: string, data) {
    if (data.password) {
      data.passwordHash = await bcrypt.hash(data.password, 10);
      delete data.password;
    }
    return this.userModel.findByIdAndUpdate(id, data, { new: true });
  }

  remove(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
