import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrirModalPerfilComponent } from './abrir-modal-perfil.component';

describe('AbrirModalPerfilComponent', () => {
  let component: AbrirModalPerfilComponent;
  let fixture: ComponentFixture<AbrirModalPerfilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbrirModalPerfilComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AbrirModalPerfilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
