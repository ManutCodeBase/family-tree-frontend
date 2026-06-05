import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingController, ActionSheetController } from '@ionic/angular';
import { SuccesssAcceptInviteComponent } from 'src/app/re-useable-components/success-accept-invite/successs-accept-invite/successs-accept-invite.component';
import { ViewImageModalComponent } from 'src/app/re-useable-components/view-image-modal/view-image-modal/view-image-modal.component';
import { SuccessDeclineRequestComponent } from 'src/app/re-useable-components/success-decline-request/success-decline-request/success-decline-request.component';
import { MemberDeclineRequestComponent } from 'src/app/re-useable-components/member-decline-request/member-decline-request/member-decline-request.component';

@Component({
  selector: 'app-view-request',
  templateUrl: './view-request.component.html',
  styleUrls: ['./view-request.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class ViewRequestComponent  implements OnInit {

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private modalController:ModalController,
    private actionSheetController:ActionSheetController
  ) { }

  ngOnInit() {}

  navigate(link: string){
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
      component: SuccesssAcceptInviteComponent, 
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
            console.log('Upload Image clicked');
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
      component: ViewImageModalComponent, 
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
      component: MemberDeclineRequestComponent, 
      cssClass: 'bottom-modal',
        backdropDismiss: true,
    });
    await modal.present();
  }

}
