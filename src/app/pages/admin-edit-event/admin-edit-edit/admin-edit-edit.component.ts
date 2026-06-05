import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActionSheetController, IonicModule } from '@ionic/angular';
import { LoadingController } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { SuccessEditEventComponent } from 'src/app/re-useable-components/success-edit-event/success-edit-event/success-edit-event.component';
import { TimePickerModalComponent } from 'src/app/re-useable-components/time-picker-modal/time-picker-modal/time-picker-modal.component';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';
import { DatePipe } from '@angular/common';
import { CollaborateWithComponent } from 'src/app/re-useable-components/collaborate-with/collaborate-with/collaborate-with.component';
import { EditAttendListModalComponent } from 'src/app/re-useable-components/edit-attendees-list-modal/edit-attend-list-modal/edit-attend-list-modal.component';

@Component({
  selector: 'app-admin-edit-edit',
  templateUrl: './admin-edit-edit.component.html',
  styleUrls: ['./admin-edit-edit.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule],
  providers: [DatePipe]
})
export class AdminEditEditComponent  implements OnInit {

  selectedDate: string | null = null;
  selectedTime: string | null = null;

  constructor(
    private loadingController:LoadingController,
    private modalController:ModalController,
    private router: Router,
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

  async editEvent(){
  const loading = await this.loadingController.create({
    message: 'Loading...',
    duration: 3000, 
  });

  await loading.present();
  await loading.onDidDismiss();

  const modal = await this.modalController.create({
    component: SuccessEditEventComponent, 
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

  async openEditAttendeesListModal(event: any) {
    if (event.detail.checked) { 
      const modal = await this.modalController.create({
        component: EditAttendListModalComponent,
        cssClass: 'second-bottom-modal',
        backdropDismiss: true, 
      });
      await modal.present();
    }
  }

}
