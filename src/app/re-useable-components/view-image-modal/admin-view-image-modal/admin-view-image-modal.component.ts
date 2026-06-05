import { Component, OnInit } from '@angular/core';
import { ActionSheetController, IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-view-image-modal',
  templateUrl: './admin-view-image-modal.component.html',
  styleUrls: ['./admin-view-image-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule],
})
export class AdminViewImageModalComponent implements OnInit {

  constructor(
    private modalController: ModalController,
    private router: Router
  ) { }

  ngOnInit() {}

  async dismiss() {
    await this.modalController.dismiss().then(() => {
      this.router.navigateByUrl('/admin-view-request'); // updated route
    });
  }

}
