import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActionSheetController, IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { SuccessSaveMomentComponent } from 'src/app/re-useable-components/success-save-moment/success-save-moment/success-save-moment.component';

@Component({
  selector: 'app-add-moment',
  templateUrl: './add-moment.component.html',
  styleUrls: ['./add-moment.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})
export class AddMomentComponent  implements OnInit {
  showAddPeople: boolean = false;
  searchQuery: string = '';
  selectAll:boolean = false;

  members = [
    { name: 'Lehlogonolo Kudumane', image: '../../../../assets/hloni_img001.jpg', selected: false },
    { name: 'Mpumi Menzi', image: '../../../../assets/mpumi-menzi.jpg', selected: false },
    { name: 'Suzie Wolf', image: '../../../../assets/suzie-wolf.jpg', selected: false },
    { name: 'Curtis Jackson', image: '../../../../assets/curtis-jackson.jpg', selected: false }
  ];

  constructor(
    private router:Router,
    private actionSheetController:ActionSheetController,
    private loadingController:LoadingController,
    private modalController: ModalController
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
          icon: 'cloud-upload-outline',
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

  toggleAddPeople(event: any) {
    this.showAddPeople = event.detail.checked;
    console.log('Add People toggle:', this.showAddPeople);
  }

  async saveMoment() {
    const loading = await this.loadingController.create({
      message: 'Saving...',
    });
    await loading.present();

    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessSaveMomentComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 2000); 
  }

  get filteredMembers() {
    return this.members.filter(member => 
      member.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  toggleSelectAll(event: any) {
    this.selectAll = event.detail.checked;
    this.members.forEach(member => member.selected = this.selectAll);
  }

  checkAllSelected() {
    this.selectAll = this.members.every(member => member.selected);
  }

}
