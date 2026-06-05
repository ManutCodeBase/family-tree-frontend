import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingController, ModalController } from '@ionic/angular';
import { SuccessAddDocComponent } from 'src/app/re-useable-components/success-add-doc/success-add-doc/success-add-doc.component';

@Component({
  selector: 'app-fam-member-add-private-records',
  templateUrl: './fam-member-add-private-records.component.html',
  styleUrls: ['./fam-member-add-private-records.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule] 
})
export class FamMemberAddPrivateRecordsComponent  implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  selectedFile: File | null = null;
  previewImage: string | null = null;
  selectedDocument: string = '';

  constructor(
    private router: Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  onDocumentChange(event: any) {
    this.selectedDocument = event.detail.value;
  }

  ngOnInit() {}

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  handleFileInput(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.selectedFile = target.files[0];

      if (this.selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          this.previewImage = reader.result as string;
        };
        reader.readAsDataURL(this.selectedFile);
      }
      
      this.uploadDoc();
    }
  }

  navigate(link:string){
    this.router.navigateByUrl(link)
  }
  
  async uploadDoc() {
    const loading = await this.loadingController.create({
      message: 'Adding document...',
      duration: 2000,
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss(); 
      const modal = await this.modalController.create({
        component: SuccessAddDocComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 2000);
  }

}
