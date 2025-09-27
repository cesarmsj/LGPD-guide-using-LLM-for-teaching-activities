import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarInteracoesComponent } from './listar-interacoes.component';

describe('ListarInteracoesComponent', () => {
  let component: ListarInteracoesComponent;
  let fixture: ComponentFixture<ListarInteracoesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListarInteracoesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarInteracoesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
