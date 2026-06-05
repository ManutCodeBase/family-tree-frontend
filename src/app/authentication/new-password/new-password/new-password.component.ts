import { Component, OnInit } from '@angular/core';
import { IonicModule,IonInput, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController, } from '@ionic/angular';
import { SuccessResetPasswordComponent } from 'src/app/re-useable-components/success-reset-password/success-reset-password/success-reset-password.component';

@Component({
  selector: 'app-new-password',
  templateUrl: './new-password.component.html',
  styleUrls: ['./new-password.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class NewPasswordComponent  implements OnInit {
  createPasswordForm!:FormGroup;

  constructor(
    private loadingController:LoadingController,
    private toastController:ToastController,
    private router:Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  passwordVisible: boolean = false;
  confirmPasswordVisible: boolean = false;

  togglePassword(field: string) {
    if (field === 'password') {
      this.passwordVisible = !this.passwordVisible;
    } else if (field === 'confirmPassword') {
      this.confirmPasswordVisible = !this.confirmPasswordVisible;
    }
  }

  markTouched(controlName: string) {
    const control = this.createPasswordForm.get(controlName);
    if (control) {
      control.markAsTouched();
    }
  }

  async updatePassword() {
    const loading = await this.loadingController.create({
      message: 'Reseting Password...',
      duration: 3000
    });
    await loading.present();

    await loading.onDidDismiss();

    const modal = await this.modalController.create({
      component: SuccessResetPasswordComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
      componentProps: {},
    });
    await modal.present();
  }

}
