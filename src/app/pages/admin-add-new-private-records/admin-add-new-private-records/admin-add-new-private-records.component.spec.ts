import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { AdminAddNewPrivateRecordsComponent } from './admin-add-new-private-records.component';

describe('AdminAddNewPrivateRecordsComponent', () => {
  let component: AdminAddNewPrivateRecordsComponent;
  let fixture: ComponentFixture<AdminAddNewPrivateRecordsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminAddNewPrivateRecordsComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminAddNewPrivateRecordsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
