import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-decline-request',
  templateUrl: './success-decline-request.component.html',
  styleUrls: ['./success-decline-request.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessDeclineRequestComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
    this.router.navigate(['/researcher-Notifications']);
  }

}
