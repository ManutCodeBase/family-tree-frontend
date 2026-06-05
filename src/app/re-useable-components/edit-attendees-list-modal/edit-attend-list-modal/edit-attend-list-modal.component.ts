import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-attend-list-modal',
  templateUrl: './edit-attend-list-modal.component.html',
  styleUrls: ['./edit-attend-list-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class EditAttendListModalComponent  implements OnInit {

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
    private modalController:ModalController,
  ) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
    this.router.navigate(['/edit-event']);
  }

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

  toggleSelectAll() {
    this.selectAll = !this.selectAll;
    this.members.forEach(member => member.selected = this.selectAll);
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

  async done(){
    await this.modalController.dismiss().then(()=>{
      this.router.navigateByUrl('/edit-event');
    })
  }

}
