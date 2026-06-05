import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { SuccessAddEventComponent } from 'src/app/re-useable-components/success-add-event/success-add-event/success-add-event.component';

@Component({
  selector: 'app-confirm-event',
  templateUrl: './confirm-event.component.html',
  styleUrls: ['./confirm-event.component.scss'],
  imports: [IonicModule, FormsModule],
  standalone: true
})
export class ConfirmEventComponent  implements OnInit {

  constructor(
    private loadingController:LoadingController,
    private modalController:ModalController,
    private router:Router
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  async confirm() {
    // Display the loading spinner
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000 // Spinner will dismiss automatically after 2 seconds
    });
    await loading.present();
  
    // After the spinner is dismissed, show the modal
    loading.onDidDismiss().then(async () => {
      const modal = await this.modalController.create({
        component: SuccessAddEventComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
        componentProps: {},   // Optional: Custom CSS class for styling
      });
      await modal.present();
    });
  }
  
}
