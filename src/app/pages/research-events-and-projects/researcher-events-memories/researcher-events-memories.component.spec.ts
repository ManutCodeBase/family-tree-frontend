import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ResearcherEventsMemoriesComponent } from './researcher-events-memories.component';

describe('ResearcherEventsMemoriesComponent', () => {
  let component: ResearcherEventsMemoriesComponent;
  let fixture: ComponentFixture<ResearcherEventsMemoriesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ResearcherEventsMemoriesComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ResearcherEventsMemoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
