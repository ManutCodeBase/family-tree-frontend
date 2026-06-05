import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-setting-notification',
  templateUrl: './setting-notification.component.html',
  styleUrls: ['./setting-notification.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class SettingNotificationComponent  implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  selectedFamilyAlerts: string[] = [];
  selectedCommentNotifications: string[] = [];
  selectedReminders: string[] = [];
  selectedSecurityAlerts: string[] = [];
  selectedAdminAlerts: string[] = [];

onFamilyAlertsChange(values: string[]) {
  this.selectedFamilyAlerts = values;
  console.log('Family Alerts:', values);
}

onCommentNotificationsChange(values: string[]) {
  this.selectedCommentNotifications = values;
  console.log('Comment & Tag Notifications:', values);
}

onRemindersChange(values: string[]) {
  this.selectedReminders = values;
  console.log('Reminders & Milestones:', values);
}

onSecurityAlertsChange(values: string[]) {
  this.selectedSecurityAlerts = values;
  console.log('Security & Account Alerts:', values);
}

onAdminAlertsChange(values: string[]) {
  this.selectedAdminAlerts = values;
  console.log('Administrative Alerts:', values);
}


}
