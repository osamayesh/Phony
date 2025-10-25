import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendreviewComponent } from './sendreview.component';

describe('SendreviewComponent', () => {
  let component: SendreviewComponent;
  let fixture: ComponentFixture<SendreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SendreviewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SendreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
