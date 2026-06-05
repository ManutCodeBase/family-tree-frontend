import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-request-permission',
  templateUrl: './success-request-permission.component.html',
  styleUrls: ['./success-request-permission.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessRequestPermissionComponent  implements OnInit {

  constructor(
    private router: Router,
    private loadingController:LoadingController,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
