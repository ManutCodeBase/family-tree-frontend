import { CommonModule, } from '@angular/common';
import { Component, OnInit, ViewChild,ElementRef, Input, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { InviteComponent } from '../../invite-modal/invite/invite.component';

@Component({
  selector: 'app-tree-layout',
  templateUrl: './tree-layout.component.html',
  styleUrls: ['./tree-layout.component.scss'],
  standalone: true,
  imports:[IonicModule, CommonModule, FormsModule],
})
export class TreeLayoutComponent  implements OnInit, OnChanges {
  @ViewChild('treeWrapper', { static: true }) treeWrapper!: ElementRef;
  @Input() expandTree: boolean = false;

  children: any[] = [];

  isDragging = false;
  startX = 0;
  startY = 0;
  scrollLeft = 0;
  scrollTop = 0;

  ngOnChanges() {
    if (this.expandTree) {
      this.populateFullTree();
    }
  }

  populateFullTree() {
    this.children = [
      {
        name: 'Child 1',
        spouse: { name: 'Spouse 1' },
        siblings: [
          {
            name: 'Grandchild 1',
            spouse: { name: 'Grandchild Spouse' },
            siblings: []
          }, 
        ]
      },
      {
        name: 'Child 2',
        spouse: { name: 'Spouse 2' },
        siblings: [
          {
            name: 'Grandchild 2',
            spouse: { name: 'Grandchild 2 Spouse' },
            siblings: []
          }
        ]
      }
    ];
  }
  

  constructor(
    private toast:ToastController,
    private loadingController:LoadingController,
    private modalController:ModalController,
    private router:Router
  ) {}

  ngOnInit() {

  const el = this.treeWrapper.nativeElement;
  
  el.addEventListener('mousedown', (e: MouseEvent) => {
    this.isDragging = true;
    this.startX = e.pageX - el.offsetLeft;
    this.startY = e.pageY - el.offsetTop;
    this.scrollLeft = el.scrollLeft;
    this.scrollTop = el.scrollTop;
  });

  el.addEventListener('mouseleave', () => {
    this.isDragging = false;
  });

  el.addEventListener('mouseup', () => {
    this.isDragging = false;
  });

  el.addEventListener('mousemove', (e: MouseEvent) => {
    if (!this.isDragging) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const y = e.pageY - el.offsetTop;
    const walkX = x - this.startX;
    const walkY = y - this.startY;
    el.scrollLeft = this.scrollLeft - walkX;
    el.scrollTop = this.scrollTop - walkY;
  });

  // const el = this.treeWrapper.nativeElement;
  // // Scroll to center horizontally on load
  // el.scrollLeft = el.scrollWidth / 2 - el.clientWidth / 2;

  }

   showIcons = false;

  async addChild() {
    if (this.children.length >= 4) {
      const toast = await this.toast.create({
        message: 'You can only add up to 4 children',
        duration: 3000,
        color:'warning',
        position: 'middle'
      });
      await toast.present();
      return;
    }
    const newChild = {
      name: 'New Child',
      code: 'CHLD-' + (this.children.length + 1),
      dates: '20XX - Living',
      spouse: null,
      siblings: []
    };
    this.children.push(newChild);
  }

  async addSpouse(child: any) {
    if (child.spouse) {
      const toast = await this.toast.create({
        message: 'Spouse already exists!',
        duration: 3000,
        color: 'warning',
        position: 'middle'
      });
      await toast.present();
      return;
    }
    child.spouse = {
      name: 'Spouse ',
      code: 'SP-' + Math.floor(Math.random() * 1000),
      dates: 'Living',
    };
  }

  addSibling(childIndex: number) {
    const sibling = {
      name: 'Child',
      code: 'SIB-' + Math.floor(Math.random() * 1000),
      dates: '20XX - Living',
    };
    this.children[childIndex].siblings.push(sibling);
  }

  toggleIcons(){
    this.showIcons = !this.showIcons;
  }

  async invite(): Promise<void> {
    const loading = await this.loadingController.create({
      message: 'Loading....',
      duration: 1000,
    });
    await loading.present();
    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: InviteComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
      await modal.present();
    }, 1000);
  }

  navigate(link:string){
    this.router.navigateByUrl(link);
  }


}
