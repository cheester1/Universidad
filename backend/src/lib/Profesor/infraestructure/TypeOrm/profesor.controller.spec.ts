import { Test, TestingModule } from '@nestjs/testing';
import { ProfesorController } from '../nest.js/profesor.controller';

describe('UserController', () => {
  let controller: ProfesorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProfesorController],
    }).compile();

    controller = module.get<ProfesorController>(ProfesorController);
  });

  it('controlador de profesor', () => {
    expect(controller).toBeDefined();
  });
});
