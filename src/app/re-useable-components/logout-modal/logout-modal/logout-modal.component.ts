import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logout-modal',
  templateUrl: './logout-modal.component.html',
  styleUrls: ['./logout-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class LogoutModalComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

   async dismiss(){
      await this.modalController.dismiss();
   }
  
   async logOut() {
    await this.dismiss();
    const loading = await this.loadingController.create({
      message: 'Logging out...',
      duration: 2000, 
    });
  
    await loading.present();
    await loading.onDidDismiss();
    this.router.navigateByUrl('/login');
  }
  
}
