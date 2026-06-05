import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-pending-members',
  templateUrl: './admin-pending-members.component.html',
  styleUrls: ['./admin-pending-members.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminPendingMembersComponent  implements OnInit {
  searchActivated: boolean = false; 
  searchTerm: string = '';

  members = [
    { name: 'Amahle Dlamini', dob: '10 March 1995', location: 'Durban, Kwazulu-Natal', image: '../../../../assets/amahle-dlamini.svg', status: 'pending' },
    { name: 'Lebohang Phiri', dob: '18 January 1993', location: 'Polokwane, Limpopo', image: '../../../../assets/lebohang-phiri.svg', status: 'approved' },
    { name: 'Nokuthula Mbatha', dob: '05 November 1996', location: 'Durban, Kwazulu-Natal', image: '../../../../assets/nokuthula-mbatha.svg', status: 'rejected' },
    { name: 'Lethabo Ramaphosa', dob: '14 April 1997', location: 'Bloemfontein, Free State', image: '../../../../assets/lethabo_ramaphosa.svg', status: 'pending' }
  ];

  filteredMembers = [...this.members];
  
  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
  }

  filterMembers() {
    this.filteredMembers = this.members.filter(member =>
      member.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      member.location.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  reviewMember(member: any) {
    console.log('Review button clicked for:', member);
  }

}
