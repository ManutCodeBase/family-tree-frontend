import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule} from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-family-member-timeline',
  templateUrl: './family-member-timeline.component.html',
  styleUrls: ['./family-member-timeline.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class FamilyMemberTimelineComponent  implements OnInit {

  searchTerm: string = '';

  constructor(
    private router: Router,
  ) { }

  events = [
    {
      title: "Ngobeni Family Picnic Invitation",
      location: "Botanical Gardens",
      date: "18 August 2025",
      time: "13:00",
      image: "../../../../assets/event-card-img.png",
      link: "/view-researcher-event"
    },
    {
      title: "Sipho's 21st Birthday Celebration",
      location: "Stev Biko",
      date: "13 January 2025",
      time: "12:00",
      image: "../../../../assets/event-card-img-002.png",
      link: "/view-researcher-event"
    },
    {
      title: "Kim Mabena's Graduation Party",
      location: "Mamelodi",
      date: "24 March 2025",
      time: "10:00",
      image: "../../../../assets/event-card--03.png",
      link: "/view-researcher-event"
    }
  ];

  ngOnInit() {}

  filteredEvents = [...this.events];

  async navigate(link:string){
    await this.router.navigateByUrl(link);
  }

  filterEvents() {
    this.filteredEvents = this.events.filter(event => 
      event.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      event.date.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
