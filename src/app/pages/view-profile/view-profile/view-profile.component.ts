import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActionSheetController, IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-profile',
  templateUrl: './view-profile.component.html',
  styleUrls: ['./view-profile.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class ViewProfileComponent  implements OnInit {

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private modalController:ModalController,
    private actionSheetController:ActionSheetController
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
          text: 'View Image',
          icon: 'eye-outline',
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

  openWhatsApp() {
    const phoneNumber = '27670662591'; 
    const url = `https://wa.me/${phoneNumber}`;
    window.open(url, '_blank');
  }
  
}
