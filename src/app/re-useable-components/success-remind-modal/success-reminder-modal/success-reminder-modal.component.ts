import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-reminder-modal',
  templateUrl: './success-reminder-modal.component.html',
  styleUrls: ['./success-reminder-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessReminderModalComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
