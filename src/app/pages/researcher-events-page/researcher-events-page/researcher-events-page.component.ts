import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-researcher-events-page',
  templateUrl: './researcher-events-page.component.html',
  styleUrls: ['./researcher-events-page.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ResearcherEventsPageComponent  implements OnInit {
  searchActivated: boolean = false; 

  searchQuery: string = ''; 

  familyEvents = [
    { name: "Ramodike's Family", members: 5, location: "Durban, Kwazulu-Natal", image: "../../../../assets/ramodike-family.svg" },
    { name: "Phiri Family", members: 8, location: "Polokwane, Limpopo", image: "../../../../assets/twala-family.svg" },
    { name: "Marium Ramodike", members: 9, location: "Durban, Kwazulu-Natal", image: "../../../../assets/foster-family.svg" },
    { name: "Lethabo Ramaphosa", members: 13, location: "Bloemfontein, Free State", image: "../../../../assets/ramaphosa-family.svg" }
  ];

  filteredEvents = [...this.familyEvents];  

  constructor(
    private router:Router
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
  }

  searchEvents() {
    this.filteredEvents = this.familyEvents.filter(event =>
      event.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

}
