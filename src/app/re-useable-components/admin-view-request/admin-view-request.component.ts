import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingController, ActionSheetController } from '@ionic/angular';
import { SuccessAcceptRequestComponent } from 'src/app/re-useable-components/success-accept-request/success-accept-request.component';
import { ViewRequestDetailsModalComponent } from 'src/app/re-useable-components/view-request-details-modal/view-request-details-modal.component';
import { SuccessDeclineRequestComponent } from 'src/app/re-useable-components/success-decline-request/success-decline-request.component';
import { AdminDeclineRequestComponent } from 'src/app/re-useable-components/admin-decline-request/admin-decline-request.component';

@Component({
  selector: 'app-admin-request',
  templateUrl: './admin-request.component.html',
  styleUrls: ['./admin-request.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class AdminRequestComponent implements OnInit {

  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private modalController: ModalController,
    private actionSheetController: ActionSheetController
  ) { }

  ngOnInit() {}

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

  async acceptRequest() {
    const loading = await this.loadingController.create({
      message: 'Processing...',
      duration: 3000, 
    });
    await loading.present();
    await loading.onDidDismiss();
    const modal = await this.modalController.create({
      component: SuccessAcceptRequestComponent, 
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
    await modal.present();
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Choose an action',
      buttons: [
        {
          text: 'View Request Details',
          icon: 'eye-outline',
          handler: () => {
            console.log('View Request Details clicked');
            this.viewRequestDetails();
          },
        },
        {
          text: 'Cancel',
          icon: 'close',
          role: 'cancel',
        },
      ],
    });
    await actionSheet.present();
  }

  async viewRequestDetails() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 1000,
    });
    await loading.present();
  
    await loading.onDidDismiss();
  
    const modal = await this.modalController.create({
      component: ViewRequestDetailsModalComponent, 
      cssClass: 'bottom-modal', 
      backdropDismiss: true,
    });
    await modal.present();
  }

  async declineRequest() {
    const loading = await this.loadingController.create({
      message: 'Processing...',
      duration: 3000, 
    });
    await loading.present();
    await loading.onDidDismiss();
    const modal = await this.modalController.create({
      component: AdminDeclineRequestComponent, 
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
    await modal.present();
  }
}
