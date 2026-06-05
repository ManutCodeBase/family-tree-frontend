import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-success-postpone-event',
  templateUrl: './success-postpone-event.component.html',
  styleUrls: ['./success-postpone-event.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class SuccessPostponeEventComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    this.modalController.dismiss();
    this.router.navigateByUrl('/view-my-event');
  }

}
