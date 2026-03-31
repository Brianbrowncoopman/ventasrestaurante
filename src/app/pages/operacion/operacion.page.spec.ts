import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OperacionPage } from './operacion.page';

describe('OperacionPage', () => {
  let component: OperacionPage;
  let fixture: ComponentFixture<OperacionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OperacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
