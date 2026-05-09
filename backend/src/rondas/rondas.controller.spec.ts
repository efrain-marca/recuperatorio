import { Test, TestingModule } from '@nestjs/testing';
import { RondasController } from './rondas.controller';

describe('RondasController', () => {
  let controller: RondasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RondasController],
    }).compile();

    controller = module.get<RondasController>(RondasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
