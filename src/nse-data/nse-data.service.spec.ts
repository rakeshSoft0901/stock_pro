import { Test, TestingModule } from '@nestjs/testing';
import { NseDataService } from './nse-data.service';

describe('NseDataService', () => {
  let service: NseDataService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NseDataService],
    }).compile();

    service = module.get<NseDataService>(NseDataService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
