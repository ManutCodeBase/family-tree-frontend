import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-researcher-memories',
  templateUrl: './researcher-memories.component.html',
  styleUrls: ['./researcher-memories.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class ResearcherMemoriesComponent  implements OnInit {

  constructor( private router:Router) { }

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  ngOnInit() {}

}
