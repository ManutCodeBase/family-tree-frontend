import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { LoadingController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-attendes',
  templateUrl: './add-attendes.component.html',
  styleUrls: ['./add-attendes.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AddAttendesComponent  implements OnInit {

  searchTerm: string = '';
  selectAll: boolean = false;

  members = [
    {
      memberImage: '../../../../assets/member0001.jpg',
      memberName: 'Marium Ramodike',
      age: 35,
      place: 'Pretoria',
      selected: false
    },
    {
      memberImage: '../../../../assets/linda_ramodike.jpg',
      memberName: 'Lindani Ramodike',
      age: 30,
      place: 'Johannesburg',
      selected: false
    },
  ];

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private toastController:ToastController
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  toggleSelection(index: number) {
    this.members[index].selected = !this.members[index].selected;
    this.updateSelectAllState(); 
  }

  get filteredMembers() {
    if (!this.searchTerm) {
      return this.members;
    }
    return this.members.filter(member =>
      member.memberName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      member.place.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      member.age.toString().includes(this.searchTerm)
    );
  }

  updateSelectAllState() {
    this.selectAll = this.members.every(member => member.selected);
  }

  toggleSelectAll() {
    this.selectAll = !this.selectAll;
    this.members.forEach(member => member.selected = this.selectAll);
  }

}
