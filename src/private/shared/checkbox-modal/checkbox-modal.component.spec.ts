import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckboxModalComponent } from './checkbox-modal.component';

describe('CheckboxModalComponent', () => {
  let component: CheckboxModalComponent;
  let fixture: ComponentFixture<CheckboxModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CheckboxModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
