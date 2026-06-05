import { Component, OnInit, HostListener } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-researcher-view-event',
  templateUrl: './researcher-view-event.component.html',
  styleUrls: ['./researcher-view-event.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class ResearcherViewEventComponent  implements OnInit {
  searchActivated: boolean = false;
  activeTab: string = 'Recents';

  constructor(
    private router: Router
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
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

}
