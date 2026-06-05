import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController, ToastController } from '@ionic/angular';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { ActionSheetController } from '@ionic/angular';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';


@Component({
  selector: 'app-researcher-profile',
  templateUrl: './researcher-profile.component.html',
  styleUrls: ['./researcher-profile.component.scss'],
  standalone:true,
  imports:[IonicModule, FormsModule, CommonModule,ReactiveFormsModule],
  providers: [DatePipe]
})
export class ResearcherProfileComponent  implements OnInit {
  selectedImage: string | ArrayBuffer | null = null;

  constructor(
    private router:Router,
    private actionSheetController:ActionSheetController,
    private loadingController:LoadingController,
    private toastController:ToastController,
    private datePipe:DatePipe,
    private modalController:ModalController,
    private formBuilder: FormBuilder,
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

  selectedDate: string | null = null;
  profileForm!: FormGroup;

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

  async editProfile() {
      const loading = await this.loadingController.create({
        message: 'Editing Profile...',
        duration: 2000,
      });

      await loading.present();
      await loading.onDidDismiss();

      const toast = await this.toastController.create({
        message: 'Profile successfully edited...',
        duration: 2000,
        color: 'success',
        position: 'top',
      });

      await toast.present();
      await toast.onWillDismiss().then(()=>{
        this.router.navigateByUrl('/researcher-home');
      });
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
