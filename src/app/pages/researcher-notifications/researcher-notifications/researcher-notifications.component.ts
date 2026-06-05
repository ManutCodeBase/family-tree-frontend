import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController  } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { SuccessApproveRequestComponent } from 'src/app/re-useable-components/success-approve-request/success-approve-request/success-approve-request.component';
import { SuccessDeclineRequestComponent } from 'src/app/re-useable-components/success-decline-request/success-decline-request/success-decline-request.component';

@Component({
  selector: 'app-researcher-notifications',
  templateUrl: './researcher-notifications.component.html',
  styleUrls: ['./researcher-notifications.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class ResearcherNotificationsComponent  implements OnInit {
  activeTab: string = 'requests';

  documents = [
    { name: 'Marium Ramodike', family: 'Ramodike', uploadedDocs: 2, image: '../../../../assets/n-image1.svg', time: '8:10 PM' },
    { name: 'Karabo Ramodike', family: 'Ramodike', uploadedDocs: 1, image: '../../../../assets/n-image2.svg', time: '10:30 AM' },
    { name: 'Olwathu Ramodike', family: 'Ramodike', uploadedDocs: 3, image: '../../../../assets/n-image3.svg', time: '10:30 AM' },
    { name: 'Fundi Ramodike', family: 'Ramodike', uploadedDocs: 4, image: '../../../../assets/n-image4.svg', time: '10:30 AM' },
    { name: 'Lebohagang Ramodike', family: 'Ramodike', uploadedDocs: 3, image: '../../../../assets/n-image5.svg', time: '10:30 AM' },
  ];

  requests = [
    { name: "Peter", action: "is requesting you to do research on the Ramodike Family", image: "../../../../assets/request-p-image1.svg", time: "8:10 PM" },
    { name: "Marium Ramodike",  action: "requested access to the Ramodike Family documents", image: "../../../../assets/n-image1.svg", time: "10:30 AM" },
  ];

  invitations = [
    { name: "Peter Ramodike", image: "../../../../assets/invitation-p-image1.svg", time: "8:10 PM", message: "has accepted your invitation to be part of your research" },
    { name: "Mariam Ramodike", image: "../../../../assets/n-image1.svg", time: "10:30 AM", message: "has accepted your invitation to be part of your research" }
  ];

  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private modalController: ModalController
  ) {}

  ngOnInit() {}

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

  selectTab(tab: string) {
    this.activeTab = tab;
  }

  connectToPerson(invite: any) {
    console.log(`You are connecting with ${invite.name}.`);
    alert(`You are now connected with ${invite.name}.`);
  }

  async approveRequest() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000
    });

    await loading.present();
    await loading.dismiss(); 

    const modal = await this.modalController.create({
      component: SuccessApproveRequestComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true
    });

    await modal.present();
  }

  async declineRequest() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000
    });

    await loading.present();
    await loading.dismiss(); 

    this.router.navigateByUrl('/decline-request');
  }
}
   
