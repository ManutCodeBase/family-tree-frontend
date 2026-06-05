import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-admin-success-add-event',
  templateUrl: './admin-success-add-event.component.html',
  styleUrls: ['./admin-success-add-event.component.scss'],
  imports: [IonicModule, FormsModule],
  standalone: true,
})
export class AdminSuccessAddEventComponent  implements OnInit {

  constructor(
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  async closeModal(){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl('/admin-view-event');
    });
   }
  
}
