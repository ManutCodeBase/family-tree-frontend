import { Component, OnInit } from '@angular/core';
import { ActionSheetController, IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { LoadingController } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { SuccessPostponeEventComponent } from 'src/app/re-useable-components/success-postpone-event/success-postpone-event/success-postpone-event.component';
import { DatePipe } from '@angular/common';
import { TimePickerModalComponent } from 'src/app/re-useable-components/time-picker-modal/time-picker-modal/time-picker-modal.component';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';

@Component({
  selector: 'app-postpone-event',
  templateUrl: './postpone-event.component.html',
  styleUrls: ['./postpone-event.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule],
  providers: [DatePipe]
})
export class PostponeEventComponent  implements OnInit {
  selectedDate: string | null = null;
  selectedTime: string | null = null;

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private modalController:ModalController,
    private actionSheetController: ActionSheetController,
    private datePipe:DatePipe
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Choose an action',
      buttons: [
        {
          text: 'Upload Image',
          icon: 'cloud-download-outline',
          handler: () => {
            console.log('Upload Image clicked');
            this.uploadImage();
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

  uploadImage() {
    console.log('Uploading image...');
  }

  async postponeEvent() {
    const loading = await this.loadingController.create({
      message: 'Loading...', 
      duration: 3000, 
    });
    await loading.present();
    await loading.onDidDismiss();
  
    const modal = await this.modalController.create({
      component: SuccessPostponeEventComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true, 
    });
  
    await modal.present();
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

  async openTimePicker() {
    const modal = await this.modalController.create({
      component: TimePickerModalComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
  
    modal.onDidDismiss().then((result) => {
      if (result.data) {
        // Format time to HH:mm format
        this.selectedTime = new Date(result.data).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    });
  
    await modal.present();
  }
  
}
