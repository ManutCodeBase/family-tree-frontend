import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastController } from '@ionic/angular'; 

@Component({
  selector: 'app-delete-account-modal',
  templateUrl: './delete-account-modal.component.html',
  styleUrls: ['./delete-account-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule] 
})
export class DeleteAccountModalComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController,
    private toastController: ToastController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

  async deleteAccount() {
    const loading = await this.loadingController.create({
      message: 'Deleting account...',
      duration: 2000,
    });
  
    await loading.present();
    await loading.onDidDismiss();
    await this.dismiss();
    this.router.navigateByUrl('/login');
    const toast = await this.toastController.create({
      message: 'You have successfully deleted your account...',
      duration: 3000,
      position: 'top',
      color: 'success'
    });
  
    await toast.present();
  }

}
