import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BebidascalientesPage } from './bebidascalientes.page';

describe('BebidascalientesPage', () => {
  let component: BebidascalientesPage;
  let fixture: ComponentFixture<BebidascalientesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BebidascalientesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
