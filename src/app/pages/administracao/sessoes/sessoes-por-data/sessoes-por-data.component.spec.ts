import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SessoesPorDataComponent } from './sessoes-por-data.component';

describe('SessoesPorDataComponent', () => {
  let component: SessoesPorDataComponent;
  let fixture: ComponentFixture<SessoesPorDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessoesPorDataComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SessoesPorDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
