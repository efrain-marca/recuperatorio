import { Test, TestingModule } from '@nestjs/testing';
import { RondasService } from './rondas.service';

describe('RondasService', () => {
  let service: RondasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RondasService],
    }).compile();

    service = module.get<RondasService>(RondasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
