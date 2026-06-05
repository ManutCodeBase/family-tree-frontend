import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FamilyMember } from 'src/app/models/FamilyMember';
import { Router } from '@angular/router';
import { InviteComponent } from '../invite-modal/invite/invite.component';

@Component({
  selector: 'app-default-tree-diagram',
  templateUrl: './default-tree-diagram.component.html',
  styleUrls: ['./default-tree-diagram.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,

})
export class DefaultTreeDiagramComponent  implements OnInit {
  iconsVisible: boolean = false;
  iconsSecondVisible: boolean = false;
  searchActivated: boolean = false; 

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  async invite() {
    const loading = await this.loadingController.create({
      message: 'Loading....',
      duration: 1000 
    });

    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: InviteComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });

      await modal.present();
    }, 1000);
  }

  toggleIcons(): void {
    this.iconsVisible = !this.iconsVisible;
  }

}
