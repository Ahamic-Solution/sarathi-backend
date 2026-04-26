import { Test, TestingModule } from '@nestjs/testing';
import { EkadashiService } from './ekadashi.service';

describe('EkadashiService', () => {
  let service: EkadashiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EkadashiService],
    }).compile();

    service = module.get<EkadashiService>(EkadashiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
