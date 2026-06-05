import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SuccessDeclineRequestAComponent } from './success-decline-request-a.component';

describe('SuccessDeclineRequestAComponent', () => {
  let component: SuccessDeclineRequestAComponent;
  let fixture: ComponentFixture<SuccessDeclineRequestAComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SuccessDeclineRequestAComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SuccessDeclineRequestAComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
