import { Injectable } from '@nestjs/common';
import { CreateNormalUserDto } from './dto/create-normal_user.dto';
import { UpdateNormalUserDto } from './dto/update-normal_user.dto';

@Injectable()
export class NormalUserService {
  create(createNormalUserDto: CreateNormalUserDto) {
    return 'This action adds a new normalUser';
  }

  findAll() {
    return `This action returns all normalUser`;
  }

  findOne(id: number) {
    return `This action returns a #${id} normalUser`;
  }

  update(id: number, updateNormalUserDto: UpdateNormalUserDto) {
    return `This action updates a #${id} normalUser`;
  }

  remove(id: number) {
    return `This action removes a #${id} normalUser`;
  }
}
