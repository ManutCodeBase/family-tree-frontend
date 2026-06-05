import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FamMemberAddPrivateRecordsComponent } from './fam-member-add-private-records.component';

describe('FamMemberAddPrivateRecordsComponent', () => {
  let component: FamMemberAddPrivateRecordsComponent;
  let fixture: ComponentFixture<FamMemberAddPrivateRecordsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FamMemberAddPrivateRecordsComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FamMemberAddPrivateRecordsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
