import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FamMemberPrivateRecordsComponent } from './fam-member-private-records.component';

describe('FamMemberPrivateRecordsComponent', () => {
  let component: FamMemberPrivateRecordsComponent;
  let fixture: ComponentFixture<FamMemberPrivateRecordsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FamMemberPrivateRecordsComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FamMemberPrivateRecordsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
