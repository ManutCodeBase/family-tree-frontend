import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { LoadingController, ToastController, ModalController, ActionSheetController   } from '@ionic/angular';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OtpComponent } from '../../otp/otp/otp.component';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-create-profile',
  templateUrl: './create-profile.component.html',
  styleUrls: ['./create-profile.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, ReactiveFormsModule],
  providers: [DatePipe]
})
export class CreateProfileComponent  implements OnInit {
  selectedImage: string | ArrayBuffer | null = null;

  selectedDate: string | null = null;
  profileForm!: FormGroup;

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private toastController:ToastController,
    private actionSheetController:ActionSheetController,
    private modalController:ModalController,
    private formBuilder: FormBuilder,
    private datePipe:DatePipe
  ) { }

  ngOnInit() {
    this.profileForm = this.formBuilder.group({
      lastName: ['', Validators.required],
      firstName: ['', Validators.required],
      idNumber: ['', [Validators.required,]],
      phoneNumber: ['', [Validators.required,]],
      dob: [''],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      province: ['', Validators.required],
      postcode: ['', Validators.required],
      citizenship: ['', Validators.required],
      gender: ['', Validators.required],
      race: ['', Validators.required],
      disability: ['', Validators.required]
    });
  }

  navigate(link: string){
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
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedImage = reader.result;
      };
      reader.readAsDataURL(file); 
      console.log('File selected:', file.name);
    }
  }

  async createProfile() {
      const loading = await this.loadingController.create({
        message: 'Creating Profile...',
        duration: 2000,
      });
      await loading.present();
      await loading.onDidDismiss();
      const toast = await this.toastController.create({
        message: 'Profile successfully created...',
        duration: 2000,
        color: 'success',
        position: 'middle',
      });

      await toast.present();

      setTimeout(async () => {
        const modal = await this.modalController.create({
          component: OtpComponent,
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
