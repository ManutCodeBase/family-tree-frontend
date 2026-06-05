import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { LoadingController, ModalController, ActionSheetController } from '@ionic/angular';
import { SuccessEditProfileComponent } from 'src/app/re-useable-components/success-edit-profile/success-edit-profile/success-edit-profile.component';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-admin-edit-profile',
  templateUrl: './admin-edit-profile.component.html',
  styleUrls: ['./admin-edit-profile.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule],
  providers:[DatePipe]
})
export class AdminEditProfileComponent  implements OnInit {

  selectedImage: string | ArrayBuffer | null = null;
  selectedDate: string | null = null;

  constructor(
    private modalController:ModalController,
    private actionSheetController:ActionSheetController,
    private loadingController:LoadingController,
    private router:Router,
    private datePipe:DatePipe
  ) { }

  ngOnInit() {}

  async dismissModal(){
    await this.modalController.dismiss(()=>{
      this.router.navigateByUrl('/home');
    })
  }

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Choose an action',
      buttons: [
        {
          text: 'Upload Image',
          icon: 'cloud-upload',
          handler: () => {
            console.log('Upload Image clicked');
            this.triggerFileInput();
          },
        },
        {
          text: 'Cancel',
          icon: 'close',
          role: 'cancel',
        },
      ],
    });
    await actionSheet.present();
  }

  triggerFileInput() {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.click();
    }
  }

  uploadImage(event: any) {
    const file = event.target.files[0]; // Get selected file
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedImage = reader.result; // Store image preview
      };
      reader.readAsDataURL(file); // Read file as URL
      console.log('File selected:', file.name);
    }
  }

 async editProfile(){
  const loading = await this.loadingController.create({
    message: 'Editing Profile...',
    duration: 2000,
  });

  await loading.present();

  // Wait for the loading to dismiss
  await loading.onDidDismiss();
  console.log('Loading dismissed!');

  setTimeout(async () => {
    const modal = await this.modalController.create({
      component: SuccessEditProfileComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
      componentProps: {},
    });

    await modal.present();
  }, 2000);
 }

 async openDatePicker() {
  const modal = await this.modalController.create({
    component: DatepickerModalComponent,
    cssClass: 'bottom-modal',
    backdropDismiss: true,
  });

  modal.onDidDismiss().then((result) => {
    if (result.data) {
      this.selectedDate = this.datePipe.transform(result.data, 'd MMMM y'); 
    }
  });
  await modal.present();
}

}
