import { Test, TestingModule } from '@nestjs/testing';
import { NormalUserService } from './normal_user.service';

describe('NormalUserService', () => {
  let service: NormalUserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NormalUserService],
    }).compile();

    service = module.get<NormalUserService>(NormalUserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
