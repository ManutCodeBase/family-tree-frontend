import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-success-save-moment',
  templateUrl: './success-save-moment.component.html',
  styleUrls: ['./success-save-moment.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})
export class SuccessSaveMomentComponent  implements OnInit {

  constructor(
    private router:Router,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl('/view-memory');
    })
  }

}
