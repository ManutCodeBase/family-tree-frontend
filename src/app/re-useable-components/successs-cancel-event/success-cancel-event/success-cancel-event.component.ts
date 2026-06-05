import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-success-cancel-event',
  templateUrl: './success-cancel-event.component.html',
  styleUrls: ['./success-cancel-event.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SuccessCancelEventComponent  implements OnInit {

  constructor(
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  async dismiss(){
     await this.modalController.dismiss();
     this.router.navigateByUrl('/view-my-event');
  }

}
