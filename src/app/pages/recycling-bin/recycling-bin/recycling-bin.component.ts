import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingController, ModalController, ActionSheetController,AlertController } from '@ionic/angular';
import { SuccessDeleteDocumentComponent } from 'src/app/re-useable-components/success-delete-document/success-delete-document/success-delete-document.component';
import { SuccessRestoreDocumentsComponent } from 'src/app/re-useable-components/success-restore-document/success-restore-documents/success-restore-documents.component';

@Component({
  selector: 'app-recycling-bin',
  templateUrl: './recycling-bin.component.html',
  styleUrls: ['./recycling-bin.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule] 
})
export class RecyclingBinComponent  implements OnInit {
  selectedDocuments: number[] = [];

  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private modalController:ModalController,
    private actionSheetController:ActionSheetController,
    private alertController:AlertController
  ) { }

  ngOnInit() {}

  async restoreDocument(){
    const alert = await this.alertController.create({
      header: 'Restore Document',
      message: 'Are you sure you want to Restore this document(s)?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Yes',
          handler: async () => {
            await this.showLoadingForRestore(); 
            await this.showSuccessForRestore();
          }
        }
      ]
    });

    await alert.present();
  }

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

  async deleteDoc() {
    const alert = await this.alertController.create({
      header: 'Delete Document',
      message: 'Are you sure you want to delete this document(s)?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Yes',
          handler: async () => {
            await this.showLoading(); 
            await this.showSuccessModal();
          }
        }
      ]
    });

    await alert.present();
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
      component: SuccessDeleteDocumentComponent,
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
      component: SuccessRestoreDocumentsComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true, 
    });
    await modal.present();
  }

}
