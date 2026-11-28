import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminCategoriasPage } from './admin-categorias.page';

describe('AdminCategoriasPage', () => {
  let component: AdminCategoriasPage;
  let fixture: ComponentFixture<AdminCategoriasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminCategoriasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
