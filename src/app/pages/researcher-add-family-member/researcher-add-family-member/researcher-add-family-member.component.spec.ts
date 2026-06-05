import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ResearcherAddFamilyMemberComponent } from './researcher-add-family-member.component';

describe('ResearcherAddFamilyMemberComponent', () => {
  let component: ResearcherAddFamilyMemberComponent;
  let fixture: ComponentFixture<ResearcherAddFamilyMemberComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ResearcherAddFamilyMemberComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ResearcherAddFamilyMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
