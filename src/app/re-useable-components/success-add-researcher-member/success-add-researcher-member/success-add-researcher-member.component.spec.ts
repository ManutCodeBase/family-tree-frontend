import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SuccessAddResearcherMemberComponent } from './success-add-researcher-member.component';

describe('SuccessAddResearcherMemberComponent', () => {
  let component: SuccessAddResearcherMemberComponent;
  let fixture: ComponentFixture<SuccessAddResearcherMemberComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SuccessAddResearcherMemberComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SuccessAddResearcherMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
