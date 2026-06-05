import { Component, OnInit, HostListener } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController  } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-research-projects',
  templateUrl: './research-projects.component.html',
  styleUrls: ['./research-projects.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class ResearchProjectsComponent  implements OnInit {
  searchActivated: boolean = false;
  activeTab: string = 'Recents';

  searchTerm: string = '';
  researchProjects: any[] = [];
  filteredProjects: any[] = [];

  families = [
    { name: 'Ramodike Family',members: 5,location: 'Durban, Kwazulu-Natal', image: '../../../../assets/ramodike-family.svg',
      cakeIcon: '../../../../assets/too_small_members_icon.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    },
    {
      name: 'Twala Family',
      members: 8,
      location: 'Polokwane, Limpopo',
      image: '../../../../assets/twala-family.svg',
      cakeIcon: '../../../../assets/too_small_members_icon.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    },
    {
      name: 'Foster Family',
      members: 9,
      location: 'Durban, Kwazulu-Natal',
      image: '../../../../assets/foster-family.svg',
      cakeIcon: '../../../../assets/too_small_members_icon.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    },
    {
      name: 'Ramaphosa Family',
      members: 13,
      location: 'Bloemfontein, Free State',
      image: '../../../../assets/ramaphosa-family.svg',
      cakeIcon: '../../../../assets/too_small_members_icon.svg',
      locationIcon: '../../../../assets/too_small_location_icon.svg',
      route: '/family-workspace'
    }
  ];

  filteredFamilies = [...this.families];
  searchQuery: string = '';
  
  constructor(
    private router:Router,
  ) { }

  recents: string[] = ['amahle dlamini', 'johndoe', 'janedoe'];
  savedSearches: string[] = []; 

  ngOnInit() {}

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
  }

  deactivateSearch(): void {
    this.searchActivated = false; // Disable search mode
  }

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const searchContainer = document.querySelector('.search-container-data');
    const searchInput = document.querySelector('.search-container ion-input');
    
    if (
      searchContainer &&
      !searchContainer.contains(event.target as Node) &&
      searchInput &&
      !searchInput.contains(event.target as Node)
    ) {
      this.closeSearch();
    }
  }

  closeSearch() {
    this.searchActivated = false;
  }

  switchTab(tabName: string): void {
    this.activeTab = tabName;
    console.log('Active tab:', this.activeTab);
  }

  filterFamilies(event: any) {
    const query = event.target.value.toLowerCase();
    this.filteredFamilies = this.families.filter(family => 
      family.name.toLowerCase().includes(query) || 
      family.location.toLowerCase().includes(query)
    );
  }

}
