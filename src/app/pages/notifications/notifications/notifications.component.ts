import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class NotificationsComponent implements OnInit {
  activeTab: string = 'events';

  events = [
    { description: 'Violet Ngobeni has invited you to the family picnic', image: '../../../../assets/notification-image.jpg', time: '8:10 PM'},
    { description: 'The Mabena’s family has invited you to Kim Mabena’s graduation...', image: '../../../../assets/notification-image-002.jpg', time: '9:00 PM' },
    { description: 'Omolemo has cancelled her graduation. We apologize for the inconvenience.', image: '../../../../assets/notification-image.jpg', time: '3:00 PM' }
  ];

  requests = [
    { name: 'Dr Sarah Lee has invited you to be part of their research project', image: '../../../../assets/dr-sarah.jpg', time: '9:10 AM' },
   
  ];

  memories = [
    { description: 'Nomsa Khwalanga has commented on your post', image: '../../../../assets/notifications-imgae-003.jpg', time: '5:00 PM' },
    { description: 'Nothemba Letswalo liked your memory.', image: '', time: '7:30 PM'}
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['activeTab']) {
        this.activeTab = params['activeTab'];
      }
    });
  }

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

  selectTab(tab: string) {
    this.activeTab = tab;
  }
}
