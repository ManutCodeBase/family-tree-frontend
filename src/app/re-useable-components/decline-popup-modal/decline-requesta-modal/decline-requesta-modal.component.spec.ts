import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DeclineRequestaModalComponent } from './decline-requesta-modal.component';

describe('DeclineRequestaModalComponent', () => {
  let component: DeclineRequestaModalComponent;
  let fixture: ComponentFixture<DeclineRequestaModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [DeclineRequestaModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DeclineRequestaModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
