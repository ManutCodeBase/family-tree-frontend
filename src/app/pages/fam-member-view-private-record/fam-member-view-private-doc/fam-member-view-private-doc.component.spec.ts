import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FamMemberViewPrivateDocComponent } from './fam-member-view-private-doc.component';

describe('FamMemberViewPrivateDocComponent', () => {
  let component: FamMemberViewPrivateDocComponent;
  let fixture: ComponentFixture<FamMemberViewPrivateDocComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FamMemberViewPrivateDocComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FamMemberViewPrivateDocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
