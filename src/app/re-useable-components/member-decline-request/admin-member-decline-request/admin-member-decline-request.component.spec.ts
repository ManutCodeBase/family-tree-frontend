import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { AdminMemberDeclineRequestComponent } from './admin-member-decline-request.component';

describe('AdminMemberDeclineRequestComponent', () => {
  let component: AdminMemberDeclineRequestComponent;
  let fixture: ComponentFixture<AdminMemberDeclineRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminMemberDeclineRequestComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminMemberDeclineRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
