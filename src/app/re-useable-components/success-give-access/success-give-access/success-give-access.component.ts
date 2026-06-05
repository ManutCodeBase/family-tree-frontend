import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-give-access',
  templateUrl: './success-give-access.component.html',
  styleUrls: ['./success-give-access.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessGiveAccessComponent  implements OnInit {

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
