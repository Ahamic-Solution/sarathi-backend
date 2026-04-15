import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NormalUserService } from './normal_user.service';
import { CreateNormalUserDto } from './dto/create-normal_user.dto';
import { UpdateNormalUserDto } from './dto/update-normal_user.dto';

@Controller('normal-user')
export class NormalUserController {
  constructor(private readonly normalUserService: NormalUserService) {}

  @Post()
  create(@Body() createNormalUserDto: CreateNormalUserDto) {
    return this.normalUserService.create(createNormalUserDto);
  }

  @Get()
  findAll() {
    return this.normalUserService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.normalUserService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNormalUserDto: UpdateNormalUserDto) {
    return this.normalUserService.update(+id, updateNormalUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.normalUserService.remove(+id);
  }
}
