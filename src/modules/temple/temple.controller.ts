import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TempleService } from './temple.service';
import { CreateTempleDto } from './dto/create-temple.dto';
import { UpdateTempleDto } from './dto/update-temple.dto';

@Controller('temple')
export class TempleController {
  constructor(private readonly templeService: TempleService) {}

  @Post()
  create(@Body() createTempleDto: CreateTempleDto) {
    return this.templeService.create(createTempleDto);
  }

  @Get()
  findAll() {
    return this.templeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.templeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTempleDto: UpdateTempleDto) {
    return this.templeService.update(+id, updateTempleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.templeService.remove(+id);
  }
}
