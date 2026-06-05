import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CustomerChatbotComponent } from './customer-chatbot.component';

describe('CustomerChatbotComponent', () => {
  let component: CustomerChatbotComponent;
  let fixture: ComponentFixture<CustomerChatbotComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CustomerChatbotComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerChatbotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
