import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { LoadingController, ModalController } from '@ionic/angular';
import { LogoutModalComponent } from 'src/app/re-useable-components/logout-modal/logout-modal/logout-modal.component';
import { DeleteAccountModalComponent } from 'src/app/re-useable-components/delete-account-modal/delete-account-modal/delete-account-modal.component';

@Component({
  selector: 'app-security',
  templateUrl: './security.component.html',
  styleUrls: ['./security.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class SecurityComponent  implements OnInit {
  email: string = 'omolemo@familytree.com'; 
  phoneNumber: string = '+1234567890';

  isEditingEmail: boolean = false;
  isEditingPhoneNumber: boolean = false;

  constructor(
    private router: Router,
    private loadingController: LoadingController, 
    private modalController: ModalController
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  editField(field: string) {
    if (field === 'email') {
      this.isEditingEmail = true;
    } else if (field === 'phone') {
      this.isEditingPhoneNumber = true;
    }
  }

  async logOut() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000, 
      spinner: 'crescent'
    });
    await loading.present();
    await loading.onDidDismiss();
    const modal = await this.modalController.create({
      component: LogoutModalComponent,
      cssClass: 'bottom-modal'
    });
    await modal.present();
  }

  async deleteAccount(){
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000, 
      spinner: 'crescent'
    });
    await loading.present();
    await loading.onDidDismiss();
    const modal = await this.modalController.create({
      component: DeleteAccountModalComponent,
      cssClass: 'bottom-modal'
    });
    await modal.present();
  }

  async changePassword() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 1500,
    });
  
    await loading.present();
    await loading.onDidDismiss();
    this.router.navigateByUrl('/forgot-password');
  }
  

}
