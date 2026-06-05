import { Component, OnInit, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FamilyMember } from 'src/app/models/FamilyMember';

@Component({
  selector: 'app-family-tree',
  templateUrl: './family-tree.component.html',
  styleUrls: ['./family-tree.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class FamilyTreeComponent  implements OnInit {
  @Input() tree: FamilyMember[] = [];

  constructor() { }

  ngOnInit() {}

  familyTree: FamilyMember[] = [
    {
      name: 'Themba Hlakanyane',
      birthDate: 'Jan 10 1960',
      image: 'assets/themba.jpg',
      expanded: false,
      children: [
        {
          name: 'Lungile Hlakanyane',
          birthDate: '2000',
          image: 'assets/lungile.jpg',
        },
      ],
    },
    {
      name: 'Nombulelo Hlakanyane',
      birthDate: 'Jan 3 1963',
      image: 'assets/nombulelo.jpg',
      expanded: false,
    },
  ];

  toggle(member: FamilyMember) {
    member.expanded = !member.expanded;
  }

}
