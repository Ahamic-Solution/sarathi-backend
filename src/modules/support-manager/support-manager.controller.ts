import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SupportManagerService } from './support-manager.service';
import { CreateSupportManagerDto } from './dto/create-support-manager.dto';
import { UpdateSupportManagerDto } from './dto/update-support-manager.dto';

@Controller('support-manager')
export class SupportManagerController {
  constructor(private readonly supportManagerService: SupportManagerService) {}

  @Post()
  create(@Body() createSupportManagerDto: CreateSupportManagerDto) {
    return this.supportManagerService.create(createSupportManagerDto);
  }

  @Get()
  findAll() {
    return this.supportManagerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.supportManagerService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSupportManagerDto: UpdateSupportManagerDto) {
    return this.supportManagerService.update(+id, updateSupportManagerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.supportManagerService.remove(+id);
  }
}
