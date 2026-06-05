import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ResearcherViewMemoryComponent } from './researcher-view-memory.component';

describe('ResearcherViewMemoryComponent', () => {
  let component: ResearcherViewMemoryComponent;
  let fixture: ComponentFixture<ResearcherViewMemoryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ResearcherViewMemoryComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ResearcherViewMemoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
