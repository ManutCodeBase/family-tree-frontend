import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController, GestureController, GestureDetail } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-view-memory',
  templateUrl: './admin-view-memory.component.html',
  styleUrls: ['./admin-view-memory.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AdminViewMemoryComponent  implements OnInit {

  @ViewChild('zoomableContent', { static: true }) zoomableContent!: ElementRef;
  private scale = 1; 
  private startScale = 1;
  private baseDistance = 0;
  private startX = 0;
  private startY = 0;
  private movingX = 0;
  private movingY = 0;
  
  contributor: boolean = false;

  constructor(
    private router: Router,
    private gestureCtrl: GestureController
  ) { }


  ngOnInit(): void {
   
  }

  //standard way for zoom in
  ngAfterViewInit() {
    const gesture = this.gestureCtrl.create({
      el: this.zoomableContent.nativeElement,
      gestureName: 'pinch',
      passive: true,
      onStart: (ev: GestureDetail) => {
        this.startX = ev.currentX;
        this.startY = ev.currentY;
        this.startScale = this.scale;
      },
      onMove: (ev: GestureDetail) => {
        this.movingX = ev.currentX;
        this.movingY = ev.currentY;
        const dx = this.movingX - this.startX;
        const dy = this.movingY - this.startY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const scaleFactor = distance / 100; // Adjust sensitivity
        this.scale = Math.max(1, Math.min(3, this.startScale * scaleFactor));
        this.zoomableContent.nativeElement.style.transform = `scale(${this.scale})`;
      }
    });
    gesture.enable();
  }

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

}
