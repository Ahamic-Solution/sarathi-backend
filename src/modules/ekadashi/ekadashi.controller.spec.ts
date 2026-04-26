import { Test, TestingModule } from '@nestjs/testing';
import { EkadashiController } from './ekadashi.controller';
import { EkadashiService } from './ekadashi.service';

describe('EkadashiController', () => {
  let controller: EkadashiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EkadashiController],
      providers: [EkadashiService],
    }).compile();

    controller = module.get<EkadashiController>(EkadashiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
