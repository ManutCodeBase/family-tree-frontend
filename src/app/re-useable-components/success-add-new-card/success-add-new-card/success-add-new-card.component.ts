import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-add-new-card',
  templateUrl: './success-add-new-card.component.html',
  styleUrls: ['./success-add-new-card.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessAddNewCardComponent  implements OnInit {

  constructor(
    private router: Router,
    private loadingController:LoadingController,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl('//add-card');
    })
  }

}
