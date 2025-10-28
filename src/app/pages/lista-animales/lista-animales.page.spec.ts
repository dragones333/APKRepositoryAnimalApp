import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaAnimalesPage } from './lista-animales.page';

describe('ListaAnimalesPage', () => {
  let component: ListaAnimalesPage;
  let fixture: ComponentFixture<ListaAnimalesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaAnimalesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
