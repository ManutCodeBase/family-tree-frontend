import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { SuccessPaymentModalComponent } from 'src/app/re-useable-components/success-payment-modal/success-payment-modal/success-payment-modal.component';

@Component({
  selector: 'app-add-card',
  templateUrl: './add-card.component.html',
  styleUrls: ['./add-card.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AddCardComponent  implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  selectedPayment: string | null = null;
  uploadedFileName: string | null = null;

  constructor(
    private router: Router,
    private loadingController:LoadingController,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  
  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  async onContinue() {
    if (this.selectedPayment === 'add-card') {
      this.navigate('/add-new-card');
    } else if (this.selectedPayment === 'cash-payment') {
      await this.pay();
    } else if (this.selectedPayment === 'eft-payment') {
      await this.pay();
    } else if (this.selectedPayment === 'cash-send') {
      await this.pay();
    } else {
      console.log('No payment method selected');
    }
  }

  async pay() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 3000 
    });

    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessPaymentModalComponent,
        backdropDismiss: true, 
        cssClass: 'bottom-modal' 
      });

      await modal.present();
    }, 3000); 
  }

  triggerFileUpload() {
    this.fileInput.nativeElement.click();
  }

  handleFileUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.uploadedFileName = file.name;
    }
  }

}
