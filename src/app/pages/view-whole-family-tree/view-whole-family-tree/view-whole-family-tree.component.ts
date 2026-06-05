import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DefaultTreeDiagramComponent } from "../../../re-useable-components/default-tree-diagram/default-tree-diagram.component";

@Component({
  selector: 'app-view-whole-family-tree',
  templateUrl: './view-whole-family-tree.component.html',
  styleUrls: ['./view-whole-family-tree.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, DefaultTreeDiagramComponent]
})
export class ViewWholeFamilyTreeComponent  implements OnInit {

  constructor(
    private router:Router,
  ) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }


}
