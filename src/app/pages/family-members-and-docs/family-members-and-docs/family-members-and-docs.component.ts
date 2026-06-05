import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-family-members-and-docs',
  templateUrl: './family-members-and-docs.component.html',
  styleUrls: ['./family-members-and-docs.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class FamilyMembersAndDocsComponent  implements OnInit {
  searchActivated: boolean = false;
  activeTab: string = 'Recents';

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
  }

  deactivateSearch(): void {
    this.searchActivated = false; // Disable search mode
  }

}
