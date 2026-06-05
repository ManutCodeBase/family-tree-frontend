import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-researcher-view-memory',
  templateUrl: './researcher-view-memory.component.html',
  styleUrls: ['./researcher-view-memory.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule ]
})
export class ResearcherViewMemoryComponent  implements OnInit {
  
  contributor: boolean = false;

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

}
