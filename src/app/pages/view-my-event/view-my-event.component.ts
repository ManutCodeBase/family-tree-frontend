import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { SuccesssAcceptInviteComponent } from 'src/app/re-useable-components/success-accept-invite/successs-accept-invite/successs-accept-invite.component';
import { SuccessDeclineEventComponent } from 'src/app/re-useable-components/success-decline-event/success-decline-event/success-decline-event.component';
import { InviteComponent } from 'src/app/re-useable-components/invite-modal/invite/invite.component';
import { MaybeDialogComponentComponent } from 'src/app/re-useable-components/maybe-component/maybe-dialog-component/maybe-dialog-component.component';

@Component({
  selector: 'app-view-my-event', 
  templateUrl: './view-my-event.component.html',  
  styleUrls: ['./view-my-event.component.scss'],  
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class ViewMyEventComponent implements OnInit {  

  contributor: boolean = true;

  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private modalController: ModalController
  ) { }

  ngOnInit() {}

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

  cancelEvent() {
    // Add functionality for canceling event if needed
  }

  async acceptEvent() {
    console.log('Accepted event');
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccesssAcceptInviteComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
        componentProps: {},
      });
      await modal.present();
    }, 2000);
  }

  async maybeEvent() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 3000
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: MaybeDialogComponentComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 3000);
  }

  async declineEvent() {
    console.log('Declined event');
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessDeclineEventComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
        componentProps: {},
      });
      await modal.present();
    }, 2000);
  }

  async invite() {
    const loading = await this.loadingController.create({
      message: 'Loading....',
      duration: 1000
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: InviteComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 1000);
  }
}
