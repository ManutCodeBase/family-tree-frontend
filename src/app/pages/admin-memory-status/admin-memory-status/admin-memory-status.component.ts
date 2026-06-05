import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-memory-status',
  templateUrl: './admin-memory-status.component.html',
  styleUrls: ['./admin-memory-status.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AdminMemoryStatusComponent  implements OnInit {
  hearts: { left: number; delay: number }[] = [];

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  onLike() {
    console.log('Liked button clicked...');
    const newHeart = {
      left: Math.random() * window.innerWidth * 0.8,
      delay: Math.random() * 500
    };
    this.hearts.push(newHeart);
    console.log(this.hearts);
  
    setTimeout(() => {
      this.hearts.shift();
    }, 3000);
  }

}
