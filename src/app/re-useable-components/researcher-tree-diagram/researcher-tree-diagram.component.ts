import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-researcher-tree-diagram',
  templateUrl: './researcher-tree-diagram.component.html',
  styleUrls: ['./researcher-tree-diagram.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class ResearcherTreeDiagramComponent  implements OnInit {

  showNodes = false;
  showContent = false;

  constructor(
    private router:Router
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  toggleNodes(){
    this.showNodes = !this.showNodes;
  }

  toggleMoreContent(){
    this.showContent = !this.showContent;
  }

  hideMoreContent(){
    this.showContent = this.showContent;
  }

}
