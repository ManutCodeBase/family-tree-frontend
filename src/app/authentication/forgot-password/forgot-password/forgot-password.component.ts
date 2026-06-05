import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class ForgotPasswordComponent  implements OnInit {

  constructor(
    private loadingController:LoadingController,
    private toastController:ToastController,
    private router:Router
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  async forgotPassword() {
    const loading = await this.loadingController.create({
      message: 'Loading...', 
      duration: 2000     
    });
    await loading.present();

    setTimeout(async () => {
      await loading.dismiss();
      
      const toast = await this.toastController.create({
        message: 'OTP was sent successfully to your email...',
        duration: 3000,         
        position: 'middle',        
        color: 'success', 
      });
      await toast.present();
      await toast.onDidDismiss().then(()=>{
        this.router.navigate(['/verify-otp']);
      })
    }, 2000);
  }

}
