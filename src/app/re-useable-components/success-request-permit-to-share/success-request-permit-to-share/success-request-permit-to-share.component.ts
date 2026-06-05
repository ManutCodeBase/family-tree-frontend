import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-request-permit-to-share',
  templateUrl: './success-request-permit-to-share.component.html',
  styleUrls: ['./success-request-permit-to-share.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessRequestPermitToShareComponent  implements OnInit {

  constructor(
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
