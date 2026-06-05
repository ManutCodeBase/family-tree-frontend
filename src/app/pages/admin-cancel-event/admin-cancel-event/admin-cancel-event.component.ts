import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { SuccessCancelEventComponent } from 'src/app/re-useable-components/successs-cancel-event/success-cancel-event/success-cancel-event.component';

@Component({
  selector: 'app-admin-cancel-event',
  templateUrl: './admin-cancel-event.component.html',
  styleUrls: ['./admin-cancel-event.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AdminCancelEventComponent  implements OnInit {

  selectedReason: string = '';
  otherReason: string = '';

  constructor(
    private loadingController:LoadingController,
    private modalController:ModalController,
    private router:Router,
    private toastController:ToastController
  ) { }

  ngOnInit() {}
  
  async cancelEvent() {
    if (this.selectedReason === 'other' && !this.otherReason.trim()) {
      const toast = await this.toastController.create({
        message: 'Please provide a reason for cancellation.',
        duration: 3000,
        position: 'top',
        color: 'warning',
      });
      await toast.present();
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Loading...',
      spinner: 'crescent',
      duration: 3000,
    });
  
    await loading.present();
    loading.onDidDismiss().then(async () => {
      const modal = await this.modalController.create({
        component: SuccessCancelEventComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    });
  }

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

}
