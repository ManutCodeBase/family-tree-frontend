import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-successs-modal',
  templateUrl: './successs-modal.component.html',
  styleUrls: ['./successs-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccesssModalComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
    this.router.navigate(['/login']);
  }

}
