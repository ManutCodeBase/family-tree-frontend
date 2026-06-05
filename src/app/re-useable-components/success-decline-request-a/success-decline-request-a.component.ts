import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-success-decline-request-a',
  templateUrl: './success-decline-request-a.component.html',
  styleUrls: ['./success-decline-request-a.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessDeclineRequestAComponent implements OnInit {

  constructor(
    private router: Router,
    private modalController: ModalController,
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
    this.router.navigate(['/admin-Notifications']);
  }
}
