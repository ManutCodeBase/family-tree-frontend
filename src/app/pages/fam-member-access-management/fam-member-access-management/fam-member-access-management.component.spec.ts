import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FamMemberAccessManagementComponent } from './fam-member-access-management.component';

describe('FamMemberAccessManagementComponent', () => {
  let component: FamMemberAccessManagementComponent;
  let fixture: ComponentFixture<FamMemberAccessManagementComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FamMemberAccessManagementComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FamMemberAccessManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
