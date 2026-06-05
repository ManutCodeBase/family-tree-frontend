import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingController, ModalController, ActionSheetController,AlertController } from '@ionic/angular';
import { SuccessDeleteDocumentComponent } from 'src/app/re-useable-components/success-delete-document/success-delete-document/success-delete-document.component';
import { SuccessRestoreDocumentsComponent } from 'src/app/re-useable-components/success-restore-document/success-restore-documents/success-restore-documents.component';
import { DeleteQuestionModalComponent } from 'src/app/re-useable-components/question-delete-modal/delete-question-modal/delete-question-modal.component';
import { RestoreQuestionModalComponent } from 'src/app/re-useable-components/restore-question-modal/restore-question-modal/restore-question-modal.component';


@Component({
  selector: 'app-fam-member-recycle-bin',
  templateUrl: './fam-member-recycle-bin.component.html',
  styleUrls: ['./fam-member-recycle-bin.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class FamMemberRecycleBinComponent  implements OnInit {

  selectedDocuments: number[] = [];

  documentNames: string[] = [
    'ID Document',
    'Birth Certificate',
    'Passport',
    'Driver’s License',
    'Utility Bill',
    'Marriage Certificate'
  ];
  
  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private modalController:ModalController,
    private actionSheetController:ActionSheetController,
    private alertController:AlertController
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  toggleSelection(index: number) {
    const selectedIndex = this.selectedDocuments.indexOf(index);
    if (selectedIndex > -1) {
      this.selectedDocuments.splice(selectedIndex, 1);
    } else {
      this.selectedDocuments.push(index);
    }
  }

  isSelected(index: number): boolean {
    return this.selectedDocuments.includes(index);
  }

  async showLoading() {
    const loading = await this.loadingController.create({
      message: 'Deleting document...',
      duration: 2000,
      spinner: 'crescent'
    });

    await loading.present();
    await loading.onDidDismiss(); 
  }

  async showSuccessModal() {
    const modal = await this.modalController.create({
      component: DeleteQuestionModalComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true, 
    });
    await modal.present();
  }

  async showLoadingForRestore(){
    const loading = await this.loadingController.create({
      message: 'Restoring document(s)...',
      duration: 2000,
    });
    await loading.present();
    await loading.onDidDismiss(); 
  }

  async showSuccessForRestore(){
    const modal = await this.modalController.create({
      component: RestoreQuestionModalComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true, 
    });
    await modal.present();
  }


}
