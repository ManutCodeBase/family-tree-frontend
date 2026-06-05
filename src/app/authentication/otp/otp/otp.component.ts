import { Component, OnInit, ViewChild } from '@angular/core';
import { IonicModule, IonInput } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { LoadingController,ToastController,ModalController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { SuccesssModalComponent } from 'src/app/re-useable-components/success-modal/successs-modal/successs-modal.component';

@Component({
  selector: 'app-otp',
  templateUrl: './otp.component.html',
  styleUrls: ['./otp.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class OtpComponent  implements OnInit {
  @ViewChild('box1', { static: false }) box1!: IonInput;
  @ViewChild('box2', { static: false }) box2!: IonInput;
  @ViewChild('box3', { static: false }) box3!: IonInput;
  @ViewChild('box4', { static: false }) box4!: IonInput;

  email: string = '';
  otp: string = '';

  constructor(
    private loadingController:LoadingController,
    private toastController:ToastController,
    private router:Router,
    private route:ActivatedRoute,
    private modalController:ModalController,
    private alertController:AlertController
  ) { }

  ngOnInit() {}

  onInputChange(event: Event, nextInput: IonInput | null) {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value;
    if (typeof inputValue !== 'string' || !/^\d+$/.test(inputValue)) {
      input.value = '';
      return;
    }
    if (inputValue && nextInput) {
      nextInput.setFocus();
    } else if (!nextInput) {
      this.onSubmit();
    }
  }

  async onSubmit() {
    await this.dismiss();
  
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000,
    });
    await loading.present();
    await loading.onDidDismiss();
    const toast = await this.toastController.create({
      message: 'OTP successfully verified...',
      duration: 2000,
      color: 'success',
      position: 'middle',
    });
    await toast.present();

    this.router.navigateByUrl('/create-password');
  }
  
  dismiss(){
    this.modalController.dismiss(()=>{
      this.router.navigateByUrl('/login');
    })
  }


  async resendOtpAlert() {
    const alert = await this.alertController.create({
      header: 'Resend OTP',
      message: 'Are you sure you want to resend the OTP?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Resend OTP canceled');
          }
        },
        {
          text: 'Yes',
          handler: () => {
            this.resendOtp();
            console.log('Resend OTP confirmed');
          }
        }
      ]
    });

    await alert.present();
  }

  async resendOtp() {
    const loading = await this.loadingController.create({
      message: 'Resending OTP...',
      duration: 2000 
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const toast = await this.toastController.create({
        message: 'An OTP was sent to your email successfully...',
        duration: 2000,
        color: 'success',
        position: 'top'
      });
      await toast.present();
    }, 2000);
  }

}
