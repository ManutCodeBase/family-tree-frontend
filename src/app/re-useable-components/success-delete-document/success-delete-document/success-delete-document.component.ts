import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-delete-document',
  templateUrl: './success-delete-document.component.html',
  styleUrls: ['./success-delete-document.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessDeleteDocumentComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

}
