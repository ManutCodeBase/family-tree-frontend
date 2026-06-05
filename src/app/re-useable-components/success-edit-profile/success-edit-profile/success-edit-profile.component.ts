import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-edit-profile',
  templateUrl: './success-edit-profile.component.html',
  styleUrls: ['./success-edit-profile.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessEditProfileComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dissmissModal(){
   await this.modalController.dismiss();
  }

  navigate(){
    this.router.navigate(['/home'])
  }

}
