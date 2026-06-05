import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-payment-modal',
  templateUrl: './success-payment-modal.component.html',
  styleUrls: ['./success-payment-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessPaymentModalComponent  implements OnInit {

  constructor(
    private router: Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
