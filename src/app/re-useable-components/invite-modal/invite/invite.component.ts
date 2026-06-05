import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invite',
  templateUrl: './invite.component.html',
  styleUrls: ['./invite.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class InviteComponent  implements OnInit {
  qrVisible: boolean = false;

  constructor(
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl('/home');
    })
  }

  async navigate(link:string){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl(link);
    })
  }

  toggleQRCode() {
    this.qrVisible = !this.qrVisible; 
  }

  shareContent() {
    if (navigator.share) {
      navigator.share({
        title: 'Check this out!',
        text: 'Hey! Check out this awesome content.',
        url: window.location.href
      })
      .then(() => console.log('Successful share'))
      .catch((error) => console.log('Error sharing:', error));
    } else {
      console.log('Web Share API not supported');
    }
  }

}
