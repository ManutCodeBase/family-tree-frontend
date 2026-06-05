import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { AdminSuccessDeclineRequestComponent } from './admin-success-decline-request.component';

describe('AdminSuccessDeclineRequestComponent', () => {
  let component: AdminSuccessDeclineRequestComponent;
  let fixture: ComponentFixture<AdminSuccessDeclineRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminSuccessDeclineRequestComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminSuccessDeclineRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
