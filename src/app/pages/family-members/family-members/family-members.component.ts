import { Component, OnInit, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-family-members',
  templateUrl: './family-members.component.html',
  styleUrls: ['./family-members.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class FamilyMembersComponent  implements OnInit {

  searchActivated: boolean = false;
  activeTab: string = 'Recents';

  searchText: string = '';
  familyMembers = [
    { name: 'Marium Ramodike', birthday: '18 August 1760', location: 'Pretoria, Gauteng', image: '../../../../assets/member0001.jpg' },
    { name: 'Peter Ramodike', birthday: '18 August 2025', location: 'Pretoria, Gauteng', image: '../../../../assets/peter_ramodike.jpg' },
    { name: 'Thato Ramodike', birthday: '18 August 2025', location: 'Pretoria, Gauteng', image: '../../../../assets/thato_ramodike.jpg' },
    { name: 'Omolemo', birthday: '18 August 2025', location: 'Pretoria, Gauteng', image: '../../../../assets/thato_ramodike.jpg' }
  ];
  
  filteredFamilyMembers = [...this.familyMembers];

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private modalController:ModalController
  ) { }

  ngOnInit() {}

  recents: string[] = ['amahle dlamini', 'johndoe', 'janedoe'];
  savedSearches: string[] = []; 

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

  filterFamilyMembers() {
    this.filteredFamilyMembers = this.familyMembers.filter(member =>
      member.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }


}
