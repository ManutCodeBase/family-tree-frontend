import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewAllFamilyMemoriesComponent } from './view-all-family-memories.component';

describe('ViewAllFamilyMemoriesComponent', () => {
  let component: ViewAllFamilyMemoriesComponent;
  let fixture: ComponentFixture<ViewAllFamilyMemoriesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewAllFamilyMemoriesComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewAllFamilyMemoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
