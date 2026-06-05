import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-admin-success-accept-invite',
  templateUrl: './admin-success-accept-invite.component.html',
  styleUrls: ['./admin-success-accept-invite.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class AdminSuccessAcceptInviteComponent implements OnInit {

  constructor(
    private router: Router,
    private modalController: ModalController
  ) { }

  ngOnInit() {}

  async dismiss() {
    await this.modalController.dismiss();
  }

}
