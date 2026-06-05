import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SuccesssAcceptInviteComponent } from './successs-accept-invite.component';

describe('SuccesssAcceptInviteComponent', () => {
  let component: SuccesssAcceptInviteComponent;
  let fixture: ComponentFixture<SuccesssAcceptInviteComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SuccesssAcceptInviteComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SuccesssAcceptInviteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
