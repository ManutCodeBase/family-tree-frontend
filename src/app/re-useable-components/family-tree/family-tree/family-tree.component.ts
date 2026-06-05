import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
declare var OrgChart: any;

@Component({
  selector: 'app-family-tree',
  templateUrl: './family-tree.component.html',
  styleUrls: ['./family-tree.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class FamilyTreeComponent  implements OnInit {

  constructor() { }

  ngOnInit() {
    this.createFamilyTree();
  }

  createFamilyTree() {
    const chart = new OrgChart(document.getElementById("tree"), {
      template: "olivia",
      enableDragDrop: true,
      nodeBinding: {
        field_0: "name",
        field_1: "dob",
        img_0: "img"
      },
      nodes: [
        { id: 1, name: "George Twala", dob: "08 Feb 1996", img: "../../assets/George-thwala.png" },
        { id: 2, name: "Maria Twala", dob: "18 Aug 1999", img: "../../assets/maria-thwala -new.png", pid: 1 },
        { id: 3, name: "Child 1", img: "assets/child1.png", pid: 1 },
        { id: 4, name: "Child 2", img: "assets/child2.png", pid: 1 },
        { id: 5, name: "Child 3", img: "assets/child3.png", pid: 1 }
      ]
    });
  }

}
