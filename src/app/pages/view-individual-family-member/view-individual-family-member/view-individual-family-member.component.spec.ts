import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewIndividualFamilyMemberComponent } from './view-individual-family-member.component';

describe('ViewIndividualFamilyMemberComponent', () => {
  let component: ViewIndividualFamilyMemberComponent;
  let fixture: ComponentFixture<ViewIndividualFamilyMemberComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewIndividualFamilyMemberComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewIndividualFamilyMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
