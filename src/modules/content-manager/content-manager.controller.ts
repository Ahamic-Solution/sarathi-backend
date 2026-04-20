import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ContentManagerService } from './content-manager.service';
import { CreateContentManagerDto } from './dto/create-content-manager.dto';
import { UpdateContentManagerDto } from './dto/update-content-manager.dto';

@Controller('content-manager')
export class ContentManagerController {
  constructor(private readonly contentManagerService: ContentManagerService) {}

  @Post()
  create(@Body() createContentManagerDto: CreateContentManagerDto) {
    return this.contentManagerService.create(createContentManagerDto);
  }

  @Get()
  findAll() {
    return this.contentManagerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.contentManagerService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateContentManagerDto: UpdateContentManagerDto) {
    return this.contentManagerService.update(+id, updateContentManagerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.contentManagerService.remove(+id);
  }
}
