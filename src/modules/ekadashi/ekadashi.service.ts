import { Injectable } from '@nestjs/common';
import { CreateEkadashiDto } from './dto/create-ekadashi.dto';
import { UpdateEkadashiDto } from './dto/update-ekadashi.dto';

@Injectable()
export class EkadashiService {
  create(createEkadashiDto: CreateEkadashiDto) {
    return 'This action adds a new ekadashi';
  }

  findAll() {
    return `This action returns all ekadashi`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ekadashi`;
  }

  update(id: number, updateEkadashiDto: UpdateEkadashiDto) {
    return `This action updates a #${id} ekadashi`;
  }

  remove(id: number) {
    return `This action removes a #${id} ekadashi`;
  }
}
