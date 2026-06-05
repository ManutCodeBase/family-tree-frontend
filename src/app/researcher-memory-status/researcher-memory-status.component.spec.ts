import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ResearcherMemoryStatusComponent } from './researcher-memory-status.component';

describe('ResearcherMemoryStatusComponent', () => {
  let component: ResearcherMemoryStatusComponent;
  let fixture: ComponentFixture<ResearcherMemoryStatusComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ResearcherMemoryStatusComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ResearcherMemoryStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
