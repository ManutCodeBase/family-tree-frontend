import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-decline-event',
  templateUrl: './success-decline-event.component.html',
  styleUrls: ['./success-decline-event.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class SuccessDeclineEventComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
