import { TestBed } from '@angular/core/testing';

import { ResponsavelAlunoService } from './responsavel-aluno.service';

describe('ResponsavelAlunoService', () => {
  let service: ResponsavelAlunoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResponsavelAlunoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
