import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ViewWholeFamilyTreeComponent } from './view-whole-family-tree.component';

describe('ViewWholeFamilyTreeComponent', () => {
  let component: ViewWholeFamilyTreeComponent;
  let fixture: ComponentFixture<ViewWholeFamilyTreeComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewWholeFamilyTreeComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewWholeFamilyTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
