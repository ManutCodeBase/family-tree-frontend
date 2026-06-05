import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-approve-request',
  templateUrl: './success-approve-request.component.html',
  styleUrls: ['./success-approve-request.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessApproveRequestComponent  implements OnInit {

  constructor( 
    private router:Router,
    private modalController:ModalController) 
  { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
    this.router.navigate(['/researcher-notifications']);
  }

}
