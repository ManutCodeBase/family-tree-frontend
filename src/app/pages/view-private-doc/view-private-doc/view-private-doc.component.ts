import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SuccessDeleteDocumentComponent } from 'src/app/re-useable-components/success-delete-document/success-delete-document/success-delete-document.component';

@Component({
  selector: 'app-view-private-doc',
  templateUrl: './view-private-doc.component.html',
  styleUrls: ['./view-private-doc.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ViewPrivateDocComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  async deleteDoc(){
    const loading = await this.loadingController.create({
      message: 'Deleting document...',
      duration: 2000
    });

    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessDeleteDocumentComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 2000);
  }

  giveAccess(){
    
  }

}
