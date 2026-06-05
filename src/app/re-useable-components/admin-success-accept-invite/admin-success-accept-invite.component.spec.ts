import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { AdminSuccessAcceptInviteComponent } from './admin-success-accept-invite.component';

describe('AdminSuccessAcceptInviteComponent', () => {
  let component: AdminSuccessAcceptInviteComponent;
  let fixture: ComponentFixture<AdminSuccessAcceptInviteComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminSuccessAcceptInviteComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminSuccessAcceptInviteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
