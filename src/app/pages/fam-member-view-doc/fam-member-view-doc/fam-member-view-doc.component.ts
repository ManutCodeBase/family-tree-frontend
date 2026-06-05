import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SuccessRequestPermitToShareComponent } from 'src/app/re-useable-components/success-request-permit-to-share/success-request-permit-to-share/success-request-permit-to-share.component';
import { SuccessDeleteDocModalComponent } from 'src/app/re-useable-components/success-delete-doc-modal/success-delete-doc-modal/success-delete-doc-modal.component';
import { DeleteQuestionModalComponent } from 'src/app/re-useable-components/question-delete-modal/delete-question-modal/delete-question-modal.component';

@Component({
  selector: 'app-fam-member-view-doc',
  templateUrl: './fam-member-view-doc.component.html',
  styleUrls: ['./fam-member-view-doc.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class FamMemberViewDocComponent  implements OnInit {

  showRequestBtntoShare: boolean = false;

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  ngOnInit() {}

  async deleteDoc(){
      const modal = await this.modalController.create({
        component: DeleteQuestionModalComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
    await modal.present();
  }


  async requestToShare(){
    const loading = await this.loadingController.create({
      message: 'Requesting Permission...',
      duration: 2000
    });
    await loading.present();
    setTimeout(async () =>{
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessRequestPermitToShareComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 2000);
  }

}
