import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FamMemberRecycleBinComponent } from './fam-member-recycle-bin.component';

describe('FamMemberRecycleBinComponent', () => {
  let component: FamMemberRecycleBinComponent;
  let fixture: ComponentFixture<FamMemberRecycleBinComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FamMemberRecycleBinComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FamMemberRecycleBinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
