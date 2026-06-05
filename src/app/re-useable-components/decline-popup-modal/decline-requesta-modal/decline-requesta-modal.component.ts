import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { SuccessDeclineRequestAComponent } from 'src/app/re-useable-components/success-decline-request-a/success-decline-request-a.component';

@Component({
  selector: 'app-decline-requesta-modal',
  templateUrl: './decline-requesta-modal.component.html',
  styleUrls: ['./decline-requesta-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class DeclineRequestAModalComponent implements OnInit {
  selectedReason: string = '';
  otherReason: string = '';

  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private modalController: ModalController,
    private toastController: ToastController
  ) {}

  ngOnInit() {}

  async dismiss() {
    await this.modalController.dismiss().then(() => {
      this.router.navigateByUrl('/admin-Notifications');
    });
  }

  async cancelRequest() {
    if (this.selectedReason === 'other' && !this.otherReason.trim()) {
      const toast = await this.toastController.create({
        message: 'Please provide a reason for cancellation.',
        duration: 3000,
        position: 'top',
        color: 'warning',
      });
      await toast.present();
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Loading...',
      spinner: 'crescent',
      duration: 3000,
    });

    await loading.present();

    loading.onDidDismiss().then(async () => {
      const modal = await this.modalController.create({
        component: SuccessDeclineRequestAComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    });
  }

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }
}
