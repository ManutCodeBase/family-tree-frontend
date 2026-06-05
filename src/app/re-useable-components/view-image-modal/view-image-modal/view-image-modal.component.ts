import { Component, OnInit } from '@angular/core';
import { ActionSheetController, IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-image-modal',
  templateUrl: './view-image-modal.component.html',
  styleUrls: ['./view-image-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule],
})
export class ViewImageModalComponent  implements OnInit {

  constructor(
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl('/view-request');
    })
  }

}
