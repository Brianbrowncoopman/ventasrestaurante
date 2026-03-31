import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HappyPage } from './happy.page';

describe('HappyPage', () => {
  let component: HappyPage;
  let fixture: ComponentFixture<HappyPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HappyPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
