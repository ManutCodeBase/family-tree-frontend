import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-add-new-project',
  templateUrl: './admin-add-new-project.component.html',
  styleUrls: ['./admin-add-new-project.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AdminAddNewProjectComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {}

  families = [
    { 
      name: 'Ramodike Family', 
      members: 5,
      location: 'Durban, Kwazulu-Natal', 
      image: '../../../../assets/ramodike-family.svg',
      cakeIcon: '../../../../assets/cake_smallest001.jpg',
      locationIcon: '../../../../assets/location_smallest001.jpg',
      route: '/family-workspace'
    },
    {
      name: 'Twala Family',
      members: 8,
      location: 'Polokwane, Limpopo',
      image: '../../../../assets/twala-family.svg',
      cakeIcon: '../../../../assets/cake_smallest001.jpg',
      locationIcon: '../../../../assets/location_smallest001.jpg',
      route: '/family-workspace'
    },
    {
      name: 'Foster Family',
      members: 9,
      location: 'Durban, Kwazulu-Natal',
      image: '../../../../assets/foster-family.svg',
      cakeIcon: '../../../../assets/cake_smallest001.jpg',
      locationIcon: '../../../../assets/location_smallest001.jpg',
      route: '/family-workspace'
    },
    {
      name: 'Ramaphosa Family',
      members: 13,
      location: 'Bloemfontein, Free State',
      image: '../../../../assets/ramaphosa-family.svg',
      cakeIcon: '../../../../assets/cake_smallest001.jpg',
      locationIcon: '../../../../assets/location_smallest001.jpg',
      route: '/family-workspace'
    }
  ];

  filteredFamilies = [...this.families];
  searchQuery: string = '';

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

  filterFamilies(event: any) {
    const query = event.target.value.toLowerCase();
    this.filteredFamilies = this.families.filter(family =>
      family.name.toLowerCase().includes(query) ||
      family.location.toLowerCase().includes(query)
    );
  }

}
