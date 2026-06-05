import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-success-edit-event',
  templateUrl: './success-edit-event.component.html',
  styleUrls: ['./success-edit-event.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class SuccessEditEventComponent  implements OnInit {

  constructor(
    private router: Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss().then(()=> {
      this.router.navigateByUrl('/view-my-event');
    })
  }

}
