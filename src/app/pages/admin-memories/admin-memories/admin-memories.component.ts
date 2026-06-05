import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-memories',
  templateUrl: './admin-memories.component.html',
  styleUrls: ['./admin-memories.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class AdminMemoriesComponent  implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }


}
