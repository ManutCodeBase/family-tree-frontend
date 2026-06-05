import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SuccessDeleteDocModalComponent } from './success-delete-doc-modal.component';

describe('SuccessDeleteDocModalComponent', () => {
  let component: SuccessDeleteDocModalComponent;
  let fixture: ComponentFixture<SuccessDeleteDocModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SuccessDeleteDocModalComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SuccessDeleteDocModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
