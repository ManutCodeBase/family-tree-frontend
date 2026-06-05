import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController  } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { DefaultTreeDiagramComponent } from 'src/app/re-useable-components/default-tree-diagram/default-tree-diagram.component';
import { SuccessRequestPermissionComponent } from 'src/app/re-useable-components/success-request-permission/success-request-permission.component';

@Component({
  selector: 'app-view-family-tree',
  templateUrl: './view-family-tree.component.html',
  styleUrls: ['./view-family-tree.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, DefaultTreeDiagramComponent]
})
export class ViewFamilyTreeComponent  implements OnInit {

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  async RequestPermission() {
    const loading = await this.loadingController.create({
      message: 'Requesting Permission...',
      duration: 2000 
    });
  
    await loading.present();
    await loading.onDidDismiss();

    const modal = await this.modalController.create({
      component: SuccessRequestPermissionComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
    await modal.present();
  }
  

}
