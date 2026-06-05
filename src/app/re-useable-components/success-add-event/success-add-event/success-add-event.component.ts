import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-success-add-event',
  templateUrl: './success-add-event.component.html',
  styleUrls: ['./success-add-event.component.scss'],
  imports: [IonicModule, FormsModule],
  standalone: true,
})
export class SuccessAddEventComponent  implements OnInit {

  constructor(
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  async closeModal(){
   await this.modalController.dismiss().then(()=>{
    this.router.navigateByUrl('/view-event');
   });
  }

}
