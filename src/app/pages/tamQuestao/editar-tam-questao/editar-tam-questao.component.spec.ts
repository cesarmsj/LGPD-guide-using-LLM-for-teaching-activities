import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarTamQuestaoComponent } from './editar-tam-questao.component';

describe('EditarTamQuestaoComponent', () => {
  let component: EditarTamQuestaoComponent;
  let fixture: ComponentFixture<EditarTamQuestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditarTamQuestaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarTamQuestaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
