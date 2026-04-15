import { Test, TestingModule } from '@nestjs/testing';
import { NormalUserController } from './normal_user.controller';
import { NormalUserService } from './normal_user.service';

describe('NormalUserController', () => {
  let controller: NormalUserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NormalUserController],
      providers: [NormalUserService],
    }).compile();

    controller = module.get<NormalUserController>(NormalUserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
