import { Component, HostListener, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SuccessSendDocComponent } from 'src/app/re-useable-components/success-send-doc/success-send-doc/success-send-doc.component';
import { SuccessGiveAccessComponent } from 'src/app/re-useable-components/success-give-access/success-give-access/success-give-access.component';

@Component({
  selector: 'app-fam-member-access-management',
  templateUrl: './fam-member-access-management.component.html',
  styleUrls: ['./fam-member-access-management.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class FamMemberAccessManagementComponent  implements OnInit {

  searchActivated: boolean = false; 
  selectAllChecked: boolean = false
  searchQuery: string = '';

  teamMembers = [
    { name: 'Edward Ramodike', dob: '10 March 1995', location: 'Durban, Kwazulu-Natal', image: '../../../../assets/edward-ramodike.svg', selected: false },
  ];
  filteredMembers = [...this.teamMembers];

  constructor(
    private router:Router,
    private modalController:ModalController,
    private loadingController:LoadingController
  ) { }

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  ngOnInit() {}

  async sendDocument(){
    const loading = await this.loadingController.create({
      message: 'Giving access...',
      duration: 2000
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessGiveAccessComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 2000);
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

  filterTeamMembers() {
    this.filteredMembers = this.teamMembers.filter(member =>
      member.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      member.location.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      member.dob.includes(this.searchQuery)
    );
  }

  toggleSelectAll() {
    this.selectAllChecked = !this.selectAllChecked;
    this.teamMembers.forEach(member => member.selected = this.selectAllChecked);
  }

  checkIfAllSelected() {
    this.selectAllChecked = this.teamMembers.every(member => member.selected);
  }

}
