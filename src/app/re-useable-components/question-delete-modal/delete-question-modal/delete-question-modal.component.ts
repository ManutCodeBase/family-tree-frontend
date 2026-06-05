import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SuccessDeleteDocumentComponent } from '../../success-delete-document/success-delete-document/success-delete-document.component';

@Component({
  selector: 'app-delete-question-modal',
  templateUrl: './delete-question-modal.component.html',
  styleUrls: ['./delete-question-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class DeleteQuestionModalComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

  async deleteDoc() {
    await this.dismiss();
    const loading = await this.loadingController.create({
      message: 'Loading...', 
      duration: 2000 
    });
  
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessDeleteDocumentComponent,
        cssClass: 'bottom-modal'
      });
  
      await modal.present();
    }, 2000);
  }

}
