import { Test, TestingModule } from '@nestjs/testing';
import { CursoController } from '../nest.js/curso.controller';

describe('CursoController', () => {
  let controller: CursoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CursoController],
    }).compile();

    controller = module.get<CursoController>(CursoController);
  });

  it('curso', () => {
    expect(controller).toBeDefined();
  });
});
