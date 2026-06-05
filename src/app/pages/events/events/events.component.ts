import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class EventsComponent  implements OnInit {

  searchTerm: string = '';

  events = [
    { title: 'Ngobeni Family Picnic Invitation', location: 'Botanical Gardens', date: '18 August 2025', time: '13:00', image: '../../../../assets/event-card-img.png' },
    { title: 'Sipho\'s 21st Birthday Celebration', location: 'Stev Biko', date: '13 January 2025', time: '12:00', image: '../../../../assets/event-card-img-002.png' },
    { title: 'Kim Mabena\'s Graduation Party', location: 'Mamelodi', date: '24 March 2025', time: '10:00', image: '../../../../assets/event-card--03.png' }
  ];
  activeTab: string = 'upcoming';

  myEvents = [
    {
      title: '🎉🎂 Birthday Celebration! 🎂🎉',
      location: 'White House',
      date: '20 July 2025',
      time: '2:00 PM',
    image: '../../../../assets/event-card-img.png',
    },
   
  ];
  
  filteredEvents = [...this.events];

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  filterEvents() {
    this.filteredEvents = this.events.filter(event =>
      event.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

}
