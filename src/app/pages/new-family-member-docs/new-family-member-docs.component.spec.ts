import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { NewFamilyMemberDocsComponent } from './new-family-member-docs.component';

describe('NewFamilyMemberDocsComponent', () => {
  let component: NewFamilyMemberDocsComponent;
  let fixture: ComponentFixture<NewFamilyMemberDocsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ NewFamilyMemberDocsComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(NewFamilyMemberDocsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
