import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingController, ActionSheetController } from '@ionic/angular';

import { AdminSuccessAcceptInviteComponent } from 'src/app/re-useable-components/admin-success-accept-invite/admin-success-accept-invite.component';
import { AdminViewImageModalComponent } from 'src/app/re-useable-components/view-image-modal/admin-view-image-modal/admin-view-image-modal.component';
import { AdminSuccessDeclineRequestComponent } from 'src/app/re-useable-components/success-decline-request/admin-success-decline-request/admin-success-decline-request.component';
import { AdminMemberDeclineRequestComponent } from 'src/app/re-useable-components/member-decline-request/admin-member-decline-request/admin-member-decline-request.component';

@Component({
  selector: 'app-admin-view-request',
  templateUrl: './admin-view-request.component.html',
  styleUrls: ['./admin-view-request.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class AdminViewRequestComponent implements OnInit {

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

  async acceptInvite() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 3000,
    });
    await loading.present();
    await loading.onDidDismiss();

    const modal = await this.modalController.create({
      component: AdminSuccessAcceptInviteComponent,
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
          text: 'View Image',
          icon: 'eye-outline',
          handler: () => {
            this.viewImage();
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

  async viewImage() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 1000,
    });
    await loading.present();
    await loading.onDidDismiss();

    const modal = await this.modalController.create({
      component: AdminViewImageModalComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
    await modal.present();
  }

  async declineInvite() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 3000,
    });
    await loading.present();
    await loading.onDidDismiss();

    const modal = await this.modalController.create({
      component: AdminMemberDeclineRequestComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
    await modal.present();
  }

}
