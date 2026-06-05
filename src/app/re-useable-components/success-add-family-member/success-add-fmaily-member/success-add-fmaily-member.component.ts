import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-add-fmaily-member',
  templateUrl: './success-add-fmaily-member.component.html',
  styleUrls: ['./success-add-fmaily-member.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class SuccessAddFmailyMemberComponent  implements OnInit {

  constructor(
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
    this.router.navigate(['/home']);
  }
}
