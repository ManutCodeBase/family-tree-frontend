import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SuccessDeleteDocModalComponent } from 'src/app/re-useable-components/success-delete-doc-modal/success-delete-doc-modal/success-delete-doc-modal.component';

@Component({
  selector: 'app-fam-member-view-private-doc',
  templateUrl: './fam-member-view-private-doc.component.html',
  styleUrls: ['./fam-member-view-private-doc.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule] 
})
export class FamMemberViewPrivateDocComponent  implements OnInit {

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
        component: SuccessDeleteDocModalComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 2000);
  }

  giveAccess(){
    
  }

}
