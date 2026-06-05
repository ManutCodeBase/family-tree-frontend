import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, LoadingController, ModalController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-accessibility',
  templateUrl: './accessibility.component.html',
  styleUrls: ['./accessibility.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class AccessibilityComponent  implements OnInit {

  // State variables for toggles
  vibrationFeedback: boolean = false;
  languagePreference: boolean = false;
  soundAlerts: boolean = false;
  vibrationAlerts: boolean = false;

  // State for text size select
  textSize: string = '';

  constructor(private router: Router) {}

  ngOnInit() {}

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

}
