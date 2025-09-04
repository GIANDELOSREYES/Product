import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PRODUCTLISTComponent } from './productlist.component';

describe('PRODUCTLISTComponent', () => {
  let component: PRODUCTLISTComponent;
  let fixture: ComponentFixture<PRODUCTLISTComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PRODUCTLISTComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PRODUCTLISTComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
