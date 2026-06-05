import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { SuccessAddEventComponent } from 'src/app/re-useable-components/success-add-event/success-add-event/success-add-event.component';
import { AdminSuccessAddEventComponent } from 'src/app/re-useable-components/admin-success-add-event/admin-success-add-event/admin-success-add-event.component';

@Component({
  selector: 'app-admin-confirm-event',
  templateUrl: './admin-confirm-event.component.html',
  styleUrls: ['./admin-confirm-event.component.scss'],
  imports: [IonicModule, FormsModule],
  standalone: true
})
export class AdminConfirmEventComponent  implements OnInit {

  constructor(
    private loadingController:LoadingController,
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  async confirm() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000
    });
    await loading.present();

    loading.onDidDismiss().then(async () => {
      const modal = await this.modalController.create({
        component: AdminSuccessAddEventComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
        componentProps: {}, 
      });
      await modal.present();
    });
  }

}
