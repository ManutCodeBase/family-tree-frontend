import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-send-invitation',
  templateUrl: './send-invitation.component.html',
  styleUrls: ['./send-invitation.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class SendInvitationComponent  implements OnInit {

  constructor(
    private router:Router,
    private loadingCtrl:LoadingController
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  async presentLoadingAndShare() {
    const loading = await this.loadingCtrl.create({
      message: 'Loading...',
      duration: 2000 
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      this.shareInvitation();
    }, 2000);
  }

  async shareInvitation() {
    try {
      await Share.share({
        title: 'Invitation to Join',
        text: 'Hey, check this out! Join now using this invitation link.',
        url: 'https://yourapp.com/invite',
        dialogTitle: 'Share Invitation'
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  }

}
