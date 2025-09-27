import { TestBed } from '@angular/core/testing';

import { QuestaoAvaliacaoService } from './questao-avaliacao.service';

describe('QuestaoAvaliacaoService', () => {
  let service: QuestaoAvaliacaoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuestaoAvaliacaoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
