import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoaderTesteComponent } from './loader-teste.component';

describe('LoaderTesteComponent', () => {
  let component: LoaderTesteComponent;
  let fixture: ComponentFixture<LoaderTesteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoaderTesteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LoaderTesteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
