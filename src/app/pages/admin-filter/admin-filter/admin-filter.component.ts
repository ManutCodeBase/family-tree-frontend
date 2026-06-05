import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController  } from '@ionic/angular';

@Component({
  selector: 'app-admin-filter',
  templateUrl: './admin-filter.component.html',
  styleUrls: ['./admin-filter.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class AdminFilterComponent  implements OnInit {
  ageRange = { lower: 20, upper: 40 }
  distanceRange = { lower: 0, upper: 160 }

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private toastController:ToastController
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  async filter() {
    const loading = await this.loadingController.create({
      message: 'Filtering...',
      duration: 3000
    });
  
    await loading.present();
    await loading.onDidDismiss();
  
    const toast = await this.toastController.create({
      message: 'You have successfully filtered data...',
      duration: 2000, 
      position: 'top',
      color: 'success'
    });
  
    await toast.present().then(()=>{
      this.router.navigateByUrl('/admin-home');
    });
  }

  async resetAll() {
    const loading = await this.loadingController.create({
      message: 'Reseting...',
      duration: 3000 
    });
  
    await loading.present();
    await loading.onDidDismiss();
  
    const toast = await this.toastController.create({
      message: 'Settings successfully resetted!',
      duration: 2000, 
      position: 'top',
      color: 'success'
    });
  
    await toast.present();
    await toast.onDidDismiss().then(()=>{
      this.router.navigateByUrl('/admin-home');
    })
  }

}
