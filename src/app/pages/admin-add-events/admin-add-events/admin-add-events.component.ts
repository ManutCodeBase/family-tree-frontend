import { Component, OnInit } from '@angular/core';
import { ActionSheetController, IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';
import { TimePickerModalComponent } from 'src/app/re-useable-components/time-picker-modal/time-picker-modal/time-picker-modal.component';
import { CollaborateWithComponent } from 'src/app/re-useable-components/collaborate-with/collaborate-with/collaborate-with.component';

@Component({
  selector: 'app-admin-add-events',
  templateUrl: './admin-add-events.component.html',
  styleUrls: ['./admin-add-events.component.scss'],
  standalone: true,
  imports: [ IonicModule, FormsModule, CommonModule],
  providers: [DatePipe]
})
export class AdminAddEventsComponent  implements OnInit {
  selectedDate: string | null = null;
  selectedTime: string | null = null;

  constructor(
    private router:Router,
    private loadingController: LoadingController,
    private modalController: ModalController,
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
        this.selectedTime = new Date(result.data).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    });
    await modal.present();
  }

  async openCollaborateModal() {
    const modal = await this.modalController.create({
      component: CollaborateWithComponent,
      cssClass: 'second-bottom-modal', 
      backdropDismiss: true,
    });
    modal.onDidDismiss().then((result) => {
      if (result.data) {
        console.log('Selected collaborators:', result.data);
      }
    });
    await modal.present();
  }

}
