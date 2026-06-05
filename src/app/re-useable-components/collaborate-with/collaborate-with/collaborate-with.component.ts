import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collaborate-with',
  templateUrl: './collaborate-with.component.html',
  styleUrls: ['./collaborate-with.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class CollaborateWithComponent  implements OnInit {
  searchActivated: boolean = false;
  searchTerm: string =''; 

  settingsOptions = [
    { name: 'Marium Ramodike', age: 35, location: 'Pretoria', image: '../../../../assets/member0001.jpg' },
    { name: 'Linda Ramodike', age: 35, location: 'Pretoria', image: '../../../../assets/member00002.jpg' },
  ];

  filteredOptions = [...this.settingsOptions];

  constructor(private modalController:ModalController) { }

  ngOnInit() {}

  async dismiss(){
    await this.modalController.dismiss();
  }

  filterSettings() {
    this.filteredOptions = this.settingsOptions.filter(member =>
      member.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

}
