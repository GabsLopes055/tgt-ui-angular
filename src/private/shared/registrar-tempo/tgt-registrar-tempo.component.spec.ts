import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarTempoComponent } from './tgt-registrar-tempo.component';

describe('TgtRegistrarTempoComponent', () => {
  let component: RegistrarTempoComponent;
  let fixture: ComponentFixture<RegistrarTempoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarTempoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarTempoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
