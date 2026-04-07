import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChipsModalComponent } from './chips-modal.component';

describe('ChipsModalComponent', () => {
  let component: ChipsModalComponent;
  let fixture: ComponentFixture<ChipsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChipsModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChipsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
