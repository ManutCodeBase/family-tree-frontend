import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SuccessRestoreDocumentsComponent } from '../../success-restore-document/success-restore-documents/success-restore-documents.component';

@Component({
  selector: 'app-restore-question-modal',
  templateUrl: './restore-question-modal.component.html',
  styleUrls: ['./restore-question-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class RestoreQuestionModalComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

  async restoreDoc() {
    await this.dismiss();
    const loading = await this.loadingController.create({
      message: 'Loading...', 
      duration: 2000 
    });
  
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessRestoreDocumentsComponent,
        cssClass: 'bottom-modal'
      });
      await modal.present();
    }, 2000);
  }

}
