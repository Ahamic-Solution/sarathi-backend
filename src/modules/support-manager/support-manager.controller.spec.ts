import { Test, TestingModule } from '@nestjs/testing';
import { SupportManagerController } from './support-manager.controller';
import { SupportManagerService } from './support-manager.service';

describe('SupportManagerController', () => {
  let controller: SupportManagerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SupportManagerController],
      providers: [SupportManagerService],
    }).compile();

    controller = module.get<SupportManagerController>(SupportManagerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
