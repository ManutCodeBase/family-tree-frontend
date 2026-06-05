import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { SuccessAddNewCardComponent } from 'src/app/re-useable-components/success-add-new-card/success-add-new-card/success-add-new-card.component';

@Component({
  selector: 'app-admin-add-card',
  templateUrl: './admin-add-card.component.html',
  styleUrls: ['./admin-add-card.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export default class AdminAddNewCardComponent  implements OnInit {

  constructor(
    private router: Router,
    private loadingController:LoadingController,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  async addCard() {
   
    const loading = await this.loadingController.create({
      message: 'Adding card...', 
      duration: 3000, 
    });
    await loading.present();

    setTimeout(async () => {
      await loading.dismiss(); 
      const modal = await this.modalController.create({
        component: SuccessAddNewCardComponent,
        cssClass: 'bottom-modal', 
        backdropDismiss: true, 
      });
      await modal.present();
    }, 3000);
  }

}
