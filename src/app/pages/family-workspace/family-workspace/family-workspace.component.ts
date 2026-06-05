import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController, ModalController  } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { SuccessRequestPermissionComponent } from 'src/app/re-useable-components/success-request-permission/success-request-permission.component';

@Component({
  selector: 'app-family-workspace',
  templateUrl: './family-workspace.component.html',
  styleUrls: ['./family-workspace.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class FamilyWorkspaceComponent  implements OnInit {
  searchActivated: boolean = false;
  activeTab: string = 'Recents';

  searchQuery: string = '';
  familyMembers = [
    { name: 'Marium Ramodike', birthday: '18 August 2025', location: 'Durban, Kwazulu-Natal', image: '../../../../assets/member0001.jpg' },
    { name: 'Peter Ramodike', birthday: '18 August 2025', location: 'Polokwane, Limpopo', image: '../../../../assets/peter_ramodike.jpg' },
    { name: 'Thato Ramodike', birthday: '18 August 2025', location: 'PMB, Kwazulu-Natal', image: '../../../../assets/thato_ramodike.jpg' },
    { name: 'Nosipho Twala', birthday: '18 August 2025', location: 'Bloemfontein, Free State', image: '../../../../assets/nosipho-twala.svg' },
    { name: 'Lethabo Twala', birthday: '14 April 1997', location: 'Bloemfontein, Free State', image: '../../../../assets/lethabo-twala.svg' },
  ];

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
  }

  get filteredFamilyMembers() {
    return this.familyMembers.filter(member =>
      member.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      member.location.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }
  

  async RequestPermission() {
    const loading = await this.loadingController.create({
      message: 'Requesting permission..',
      duration: 3000, 
      spinner: 'crescent',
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
  