import { Component, OnInit } from '@angular/core';
import { ActionSheetController, IonicModule, GestureController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-profile',
  templateUrl: './admin-profile.component.html',
  styleUrls: ['./admin-profile.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class AdminProfileComponent  implements OnInit {

  private zoomLevel: number = 1;
  private gesture?: any;

  constructor(
    private router:Router,
    private actionSheetController:ActionSheetController,
    private gestureCtrl: GestureController
  ) { }

  ngOnInit() {
    this.setupZoomGesture();
  }

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Choose an action',
      buttons: [
        {
          text: 'View Image',
          icon: 'eye-outline',
          handler: () => {
            console.log('Upload Image clicked');
            this.uploadImage();
          },
        },
        {
          text: 'Cancel',
          icon: 'close',
          role: 'cancel',
        },
      ],
    });
    await actionSheet.present();
  }

  uploadImage() {
    console.log('Uploading image...');
  }

  setupZoomGesture() {
    const zoomableContent = document.getElementById('zoomable-content');
    if (!zoomableContent) return;
  
    let initialScale = this.zoomLevel;
    let startDistance: number | null = null;
  
    // Handle touchstart event (Initialize values)
    zoomableContent.addEventListener('touchstart', (event: TouchEvent) => {
      if (event.touches.length === 2) {
        const touch1 = event.touches[0];
        const touch2 = event.touches[1];
  
        startDistance = Math.hypot(
          touch2.clientX - touch1.clientX,
          touch2.clientY - touch1.clientY
        );
  
        initialScale = this.zoomLevel;
      }
    });
  
    // Handle touchmove event (Zooming action)
    zoomableContent.addEventListener('touchmove', (event: TouchEvent) => {
      if (event.touches.length === 2 && startDistance !== null) {
        const touch1 = event.touches[0];
        const touch2 = event.touches[1];
  
        const currentDistance = Math.hypot(
          touch2.clientX - touch1.clientX,
          touch2.clientY - touch1.clientY
        );
  
        const scale = (currentDistance / startDistance) * initialScale;
        this.applyZoom(scale);
      }
    });
  
    // Handle touchend event (Save zoom level)
    zoomableContent.addEventListener('touchend', () => {
      const computedStyle = window.getComputedStyle(zoomableContent);
      const transform = computedStyle.transform;
  
      if (transform && transform !== 'none') {
        this.zoomLevel = parseFloat(transform.split(',')[0].split('(')[1]) || 1;
      }
    });
  }
  
  private applyZoom(scale: number) {
    const zoomableContent = document.getElementById('zoomable-content');
    if (zoomableContent) {
      // Limit the zoom level to avoid extreme scaling
      scale = Math.min(Math.max(scale, 0.5), 3); // Adjust min and max zoom levels as needed
      zoomableContent.style.transform = `scale(${scale})`;
    }
  }

}
