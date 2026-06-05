import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-member-decline-request',
  templateUrl: './admin-member-decline-request.component.html',
  styleUrls: ['./admin-member-decline-request.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class AdminMemberDeclineRequestComponent implements OnInit {

  constructor(
    private router: Router,
    private modalController: ModalController
  ) { }

  ngOnInit() {}

  async dismiss() {
    await this.modalController.dismiss();
    this.router.navigate(['/admin-home']); // Updated route for admin
  }

}
