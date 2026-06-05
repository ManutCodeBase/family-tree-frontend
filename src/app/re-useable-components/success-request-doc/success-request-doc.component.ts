import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-request-doc',
  templateUrl: './success-request-doc.component.html',
  styleUrls: ['./success-request-doc.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessRequestDocComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
