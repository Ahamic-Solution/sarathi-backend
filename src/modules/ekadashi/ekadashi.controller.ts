import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EkadashiService } from './ekadashi.service';
import { CreateEkadashiDto } from './dto/create-ekadashi.dto';
import { UpdateEkadashiDto } from './dto/update-ekadashi.dto';

@Controller('ekadashi')
export class EkadashiController {
  constructor(private readonly ekadashiService: EkadashiService) {}

  @Post()
  create(@Body() createEkadashiDto: CreateEkadashiDto) {
    return this.ekadashiService.create(createEkadashiDto);
  }

  @Get()
  findAll() {
    return this.ekadashiService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ekadashiService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEkadashiDto: UpdateEkadashiDto) {
    return this.ekadashiService.update(+id, updateEkadashiDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ekadashiService.remove(+id);
  }
}
