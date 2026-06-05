import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-all-family-events',
  templateUrl: './view-all-family-events.component.html',
  styleUrls: ['./view-all-family-events.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ViewAllFamilyEventsComponent  implements OnInit {

  events = [
    {
      title: 'Ngobeni Family Picnic Invitation',
      location: 'Botanical Gardens',
      date: '18 August 2025',
      time: '13:00',
      image: '../../../../assets/event-card-img.png',
      route: '/view-researcher-event'
    },
    {
      title: "Sipho's 21st Birthday Celebration",
      location: 'Stev Biko',
      date: '13 January 2025',
      time: '12:00',
      image: '../../../../assets/event-card-img-002.png',
      route: '/view-researcher-event'
    },
    {
      title: "Kim Mabena's Graduation Party",
      location: 'Mamelodi',
      date: '24 March 2025',
      time: '10:00',
      image: '../../../../assets/event-card--03.png',
      route: '/view-researcher-event'
    }
  ];

  filteredEvents = [...this.events];

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  searchEvents(event: any) {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredEvents = this.events.filter(ev => 
      ev.title.toLowerCase().includes(searchTerm) || 
      ev.location.toLowerCase().includes(searchTerm) || 
      ev.date.toLowerCase().includes(searchTerm)
    );
  }

}
