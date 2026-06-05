import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-add-new-project',
  templateUrl: './add-new-project.component.html',
  styleUrls: ['./add-new-project.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AddNewProjectComponent  implements OnInit {

  constructor(
    private router:Router
  ) { }

  ngOnInit() {}

  families = [
    { name: 'Ramodike Family',members: 5,location: 'Durban, Kwazulu-Natal', image: '../../../../assets/ramodike-family.svg',
      cakeIcon: '../../../../assets/too_small_green_cake.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    },
    {
      name: 'Twala Family',
      members: 8,
      location: 'Polokwane, Limpopo',
      image: '../../../../assets/twala-family.svg',
      cakeIcon: '../../../../assets/too_small_green_cake.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    },
    {
      name: 'Foster Family',
      members: 9,
      location: 'Durban, Kwazulu-Natal',
      image: '../../../../assets/foster-family.svg',
      cakeIcon: '../../../../assets/too_small_green_cake.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    },
    {
      name: 'Ramaphosa Family',
      members: 13,
      location: 'Bloemfontein, Free State',
      image: '../../../../assets/ramaphosa-family.svg',
      cakeIcon: '../../../../assets/too_small_green_cake.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    }
  ];

  filteredFamilies = [...this.families];
  searchQuery: string = '';

  navigate(link: string){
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
