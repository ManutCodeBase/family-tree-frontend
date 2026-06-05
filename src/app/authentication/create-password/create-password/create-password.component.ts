import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormGroup, } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { LoadingController, ModalController} from '@ionic/angular';
import { SuccesssModalComponent } from 'src/app/re-useable-components/success-modal/successs-modal/successs-modal.component';

@Component({
  selector: 'app-create-password',
  templateUrl: './create-password.component.html',
  styleUrls: ['./create-password.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, ]
})
export class CreatePasswordComponent  implements OnInit {
  createPasswordForm!:FormGroup;

  constructor(
    private loadingController:LoadingController,
    private modalController:ModalController,
  ) { }

  ngOnInit() {}
  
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

  async confirm() {
    const loading = await this.loadingController.create({
      message: 'Creating Password...', 
      duration: 2000                
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss(); 
      const modal = await this.modalController.create({
        component: SuccesssModalComponent, 
        cssClass: 'bottom-modal',
        backdropDismiss: true,
        componentProps: {},        
      });
      await modal.present();
    }, 2000);
  }

}
