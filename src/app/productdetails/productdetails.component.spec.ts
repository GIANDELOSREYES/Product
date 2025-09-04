import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PRODUCTDETAILSComponent } from './productdetails.component';

describe('PRODUCTDETAILSComponent', () => {
  let component: PRODUCTDETAILSComponent;
  let fixture: ComponentFixture<PRODUCTDETAILSComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PRODUCTDETAILSComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PRODUCTDETAILSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
