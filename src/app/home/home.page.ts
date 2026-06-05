import { Component, AfterViewInit, HostListener, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import FamilyTree from '@balkangraph/familytree.js';
import { LoadingController, ModalController } from '@ionic/angular';
import { InviteComponent } from '../re-useable-components/invite-modal/invite/invite.component';
import { IonContent } from '@ionic/angular';
import { TreeLayoutComponent } from '../re-useable-components/tree-layout/tree-layout/tree-layout.component';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements AfterViewInit {
  @ViewChild('iconContainer', { static: false }) iconContainer!: ElementRef;
  @ViewChild('dropdownMenu', { static: false }) dropdownMenu!: ElementRef;
  @ViewChild('scrollContent', { static: false }) content!: IonContent;
  @ViewChild('scrollTarget', { static: false }) scrollTarget!: ElementRef;
  

  isExpanded = false;
  buttonText = 'See All';

  activeTab: string = 'Recents';
  selectedSegment: string = 'recents';
  dropdownOpen: string = '';
  selectedOption: string | null = null;

  iconsVisible: boolean = false;
  iconsSecondVisible: boolean = false;
  searchActivated: boolean = false;
  showFullTree = false;
 
  
  
 


  recents: string[] = [
    'amahle dlamini', 'thando mokoena', 'lebogang phiri',
    'nokuthula mbatha', 'lethabo ramaphosa', 'sipho ngubane', 'tsholofelo molefe'
  ];
  saved: string[] = [];
  pinned: string[] = [];

  constructor(
    private router: Router,
    private modalController: ModalController,
    private loadingController: LoadingController
  ) {}

  toggleScroll() {
    this.isExpanded = !this.isExpanded;
    this.buttonText = this.isExpanded ? 'See Less' : 'See All';

    setTimeout(() => {
      if (this.isExpanded) {
     
        this.scrollTarget.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
    
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 300);
  }
  showFullTreeOnly: boolean = false;

  toggleFullTreeView() {
    this.showFullTreeOnly = !this.showFullTreeOnly;
  }
  
  toggleFullTree() {
    this.showFullTree = !this.showFullTree;
  }

 
  
  ngAfterViewInit(): void {
    const treeContainer = document.getElementById('tree-container');
    if (treeContainer) {
      new FamilyTree(treeContainer, {
        mode: 'light',
        mouseScrool: FamilyTree.action.zoom,
        template: 'john',
        nodeBinding: {
          field_0: 'name',
          field_1: 'title',
          img_0: 'photo',
        },
        nodes: [
          { id: 1, name: 'John Doe', title: 'Grandfather', photo: '../../assets/avatar-image-small.jpg' },
          { id: 2, pid: 1, name: 'Jane Doe', title: 'Grandmother', photo: '../../assets/avatar-image-small.jpg' },
          { id: 3, pid: 1, name: 'Mike Doe', title: 'Father', photo: '../../assets/avatar-image-small.jpg' },
          { id: 4, pid: 3, name: 'Chris Doe', title: 'Son', photo: '../../assets/avatar-image-small.jpg' },
          { id: 5, pid: 3, name: 'Sophie Doe', title: 'Daughter', photo: '../../assets/avatar-image-small.jpg' },
        ],
      });
    } else {
      console.error('Tree container element not found!');
    }
  }
  showPopup = false;
  heldItem: string | null = null;
  popupPosition = { top: 0, left: 0 };


  holdTimeout: any;
  
  onHoldStart(item: string, event: MouseEvent | TouchEvent) {

    this.heldItem = item;
  
 
    const target = event.target as HTMLElement;
    const rect = target.getBoundingClientRect();
  
 
    this.popupPosition = {
      top: rect.top + window.scrollY - target.offsetHeight - 175, 
      left: rect.right + 10 + window.scrollX,
    };
  
 
    this.holdTimeout = setTimeout(() => {
      this.showPopup = true;
    }, 1000); 
  
  }
  onHoldEnd() {
    clearTimeout(this.holdTimeout);
  }

  closePopup() {
    this.showPopup = false;
    this.heldItem = null;
  }


  // Segments
  segmentChanged(segment: string) {
    this.selectedSegment = segment;
  }

  // Activation
  activateSearch() {
    this.searchActivated = true;
  }
  
  deactivateSearch() {
    this.searchActivated = false;
  }
  
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event): void {
    const target = event.target as Element;
    if (
      target && !target.closest('.popup') &&
      !target.closest('.search-container') &&
      !target.closest('.tab') &&
      !target.closest('.list-item') 
    ) {
      this.deactivateSearch();
    }
  }
  // Pin/Save/Delete logic
  isPinned(item: string): boolean {
    return this.pinned.includes(item);
  }

  pinSearch(item: string): void {
    if (!this.pinned.includes(item)) {
      this.pinned.push(item);
    }
  }

  unpinSearch(item: string): void {
    this.pinned = this.pinned.filter(i => i !== item);
  }

  selectSearch(item: string): void {
    if (!this.saved.includes(item)) {
      this.saved.push(item);
      this.recents = this.recents.filter(i => i !== item);
    }
  }

  removeSearch(item: string): void {
    this.saved = this.saved.filter(i => i !== item);
    if (!this.recents.includes(item)) {
      this.recents.push(item);
    }
  }

  deleteSearch(item: string): void {
    this.recents = this.recents.filter(i => i !== item);
    this.saved = this.saved.filter(i => i !== item);
    this.pinned = this.pinned.filter(i => i !== item);
  }

  getSortedRecents(): string[] {
    return [...this.pinned, ...this.recents.filter(i => !this.pinned.includes(i))];
  }



 

  
  navigate(link: string, param?: string): void {
    if (param) {
      this.router.navigate([link], { queryParams: { activeTab: param } });
    } else {
      this.router.navigateByUrl(link);
    }
    
  }

  // UI State Management
 

toggleIcons() {
  this.iconsVisible = !this.iconsVisible;
}

toggleSecondIcons() {
  this.iconsSecondVisible = !this.iconsSecondVisible;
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

  
}