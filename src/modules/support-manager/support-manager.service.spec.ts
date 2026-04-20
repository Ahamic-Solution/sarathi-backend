import { Test, TestingModule } from '@nestjs/testing';
import { SupportManagerService } from './support-manager.service';

describe('SupportManagerService', () => {
  let service: SupportManagerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SupportManagerService],
    }).compile();

    service = module.get<SupportManagerService>(SupportManagerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
