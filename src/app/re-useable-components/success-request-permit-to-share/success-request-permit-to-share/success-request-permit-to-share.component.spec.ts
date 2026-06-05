import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SuccessRequestPermitToShareComponent } from './success-request-permit-to-share.component';

describe('SuccessRequestPermitToShareComponent', () => {
  let component: SuccessRequestPermitToShareComponent;
  let fixture: ComponentFixture<SuccessRequestPermitToShareComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SuccessRequestPermitToShareComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SuccessRequestPermitToShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
