import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-all-family-memories',
  templateUrl: './view-all-family-memories.component.html',
  styleUrls: ['./view-all-family-memories.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ViewAllFamilyMemoriesComponent  implements OnInit {
  searchActivated: boolean = false; 

  searchQuery: string = '';

  familyMembers = [
    { name: "Ramodike's Family", members: 5, location: 'Durban, Kwazulu-Natal', img: '../../../../assets/ramodike-family.svg' },
    { name: "Phiri Family", members: 8, location: 'Polokwane, Limpopo', img: '../../../../assets/twala-family.svg' },
    { name: "Marium Ramodike", members: 9, location: 'Durban, Kwazulu-Natal', img: '../../../../assets/foster-family.svg' },
    { name: "Lethabo Ramaphosa", members: 13, location: 'Bloemfontein, Free State', img: '../../../../assets/ramaphosa-family.svg' }
  ];

  filteredFamilies = [...this.familyMembers];

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
  }

  filterFamilies() {
    const query = this.searchQuery.toLowerCase();
    this.filteredFamilies = this.familyMembers.filter(family =>
      family.name.toLowerCase().includes(query) || 
      family.location.toLowerCase().includes(query)
    );
  }

}
