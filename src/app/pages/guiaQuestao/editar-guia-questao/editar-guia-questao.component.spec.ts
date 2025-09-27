import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarGuiaQuestaoComponent } from './editar-guia-questao.component';

describe('EditarGuiaQuestaoComponent', () => {
  let component: EditarGuiaQuestaoComponent;
  let fixture: ComponentFixture<EditarGuiaQuestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditarGuiaQuestaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarGuiaQuestaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
