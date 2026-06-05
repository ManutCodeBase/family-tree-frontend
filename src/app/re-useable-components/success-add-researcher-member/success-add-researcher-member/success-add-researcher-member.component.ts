import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-success-add-researcher-member',
  templateUrl: './success-add-researcher-member.component.html',
  styleUrls: ['./success-add-researcher-member.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class SuccessAddResearcherMemberComponent  implements OnInit {

  constructor(
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl('/researcher-home');
    })
  }

}
