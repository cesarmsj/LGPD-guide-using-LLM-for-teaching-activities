import { TestBed } from '@angular/core/testing';

import { InteracaoProfessorService } from './interacao-professor.service';

describe('InteracaoProfessorService', () => {
  let service: InteracaoProfessorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InteracaoProfessorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
