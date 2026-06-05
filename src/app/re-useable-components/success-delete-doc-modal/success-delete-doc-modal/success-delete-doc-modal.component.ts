import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-delete-doc-modal',
  templateUrl: './success-delete-doc-modal.component.html',
  styleUrls: ['./success-delete-doc-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessDeleteDocModalComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
