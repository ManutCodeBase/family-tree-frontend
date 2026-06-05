import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-member-decline-request',
  templateUrl: './member-decline-request.component.html',
  styleUrls: ['./member-decline-request.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class MemberDeclineRequestComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
    this.router.navigate(['/home']);
  }

}
