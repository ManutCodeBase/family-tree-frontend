import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { SuccessReminderModalComponent } from '../../success-remind-modal/success-reminder-modal/success-reminder-modal.component';

@Component({
  selector: 'app-maybe-dialog-component',
  templateUrl: './maybe-dialog-component.component.html',
  styleUrls: ['./maybe-dialog-component.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class MaybeDialogComponentComponent  implements OnInit {

  constructor(
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

  async remind() {
    await this.modalController.dismiss();
    const loading = await this.loadingController.create({
      message: 'Loading..',
      duration: 3000
    });

    await loading.present();
    setTimeout(async () => {
      await loading.dismiss(); 
      const successModal = await this.modalController.create({
        component: SuccessReminderModalComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });

      await successModal.present();
    }, 3000);
  }

}
