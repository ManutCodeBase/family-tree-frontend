import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController  } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { InviteComponent } from 'src/app/re-useable-components/invite-modal/invite/invite.component';
import FamilyTree from '@balkangraph/familytree.js';
import { FamilyMember } from 'src/app/models/FamilyMember';
import { FamilyTreeComponent } from 'src/app/re-useable-components/family-tree/family-tree.component';
import { Component, ElementRef, HostListener, OnInit, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AdminHomeComponent implements AfterViewInit {
    @ViewChild('iconContainer', { static: false }) iconContainer!: ElementRef;
    @ViewChild('dropdownMenu', { static: false }) dropdownMenu!: ElementRef;
  
    activeTab: string = 'Recents';
    selectedSegment: string = 'recents';
    dropdownOpen: string = '';
    selectedOption: string | null = null;
  
    iconsVisible: boolean = false;
    iconsSecondVisible: boolean = false;
    searchActivated: boolean = false;
  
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
  
    // Segment and Tab Handling
    segmentChanged(segment: string) {
      this.selectedSegment = segment;
    }
  
    isSelected(option: string): boolean {
      return this.selectedOption === option;
    }
  
    // Dropdown Handling
    toggleDropdown(item: string, event: MouseEvent) {
      event.stopPropagation();
      this.dropdownOpen = this.dropdownOpen === item ? '' : item;
      this.positionDropdown(event, item);
    }
  
    positionDropdown(event: MouseEvent, item: string) {
      const button = event.target as HTMLElement;
      const dropdown = this.dropdownMenu.nativeElement as HTMLElement;
      const buttonRect = button.getBoundingClientRect();
      const dropdownHeight = dropdown.offsetHeight;
      const dropdownWidth = dropdown.offsetWidth;
  
      // Ensure dropdown stays within the list container
      const listContainer = document.querySelector('.search-list-container') as HTMLElement;
      const listContainerRect = listContainer.getBoundingClientRect();
  
      // Adjust the position to fit within the list container
      let dropdownLeft = buttonRect.left + window.scrollX;
      let dropdownTop = buttonRect.bottom + window.scrollY + 10; // Below button
  
      if (dropdownLeft + dropdownWidth > listContainerRect.right) {
        dropdownLeft = listContainerRect.right - dropdownWidth - 10;
      }
  
      if (dropdownTop + dropdownHeight > listContainerRect.bottom) {
        dropdownTop = buttonRect.top + window.scrollY - dropdownHeight - 10; // Above button
        if (dropdownTop < listContainerRect.top) {
          dropdownTop = listContainerRect.top + 30; // Adjust to fit within the container
        }
      }
  
      dropdown.style.left = `${dropdownLeft}px`;
      dropdown.style.top = `${dropdownTop}px`;
      
    }
    
  
    getDropdownOptions(item: string): string[] {
      return this.isPinned(item) ? ['Unpin Search', 'Delete Search'] : ['Save Search', 'Pin Search', 'Delete Search'];
    }
  
    selectDropdownOption(option: string, item: string): void {
      switch (option) {
        case 'Unpin Search':
          this.unpinSearch(item);
          break;
        case 'Delete Search':
          this.deleteSearch(item);
          break;
        case 'Save Search':
          this.selectSearch(item);
          break;
        case 'Pin Search':
          this.pinSearch(item);
          break;
      }
      this.dropdownOpen = '';
    }
  
    // Search and Pinning Functionality
    isPinned(item: string): boolean {
      return this.pinned.includes(item);
    }
  
    selectSearch(item: string): void {
      if (!this.saved.includes(item)) {
        this.saved.push(item);
        this.recents = this.recents.filter(i => i !== item);
      }
    }
  
    pinSearch(item: string): void {
      if (!this.pinned.includes(item)) {
        this.pinned.push(item);
      }
    }
  
    unpinSearch(item: string): void {
      this.pinned = this.pinned.filter(i => i !== item);
    }
  
    deleteSearch(item: string): void {
      this.recents = this.recents.filter(i => i !== item);
      this.saved = this.saved.filter(i => i !== item);
      this.pinned = this.pinned.filter(i => i !== item);
    }
  
    removeSearch(item: string): void {
      this.saved = this.saved.filter(i => i !== item);
      this.recents.push(item);
    }
  
    getSortedRecents(): string[] {
      return [...this.pinned, ...this.recents.filter(i => !this.pinned.includes(i))];
    }
  
    // Search Activation
    activateSearch(): void {
      this.searchActivated = true;
    }
  
    deactivateSearch(): void {
      this.searchActivated = false;
    }
  
    @HostListener('document:click', ['$event'])
    onClickOutside(event: Event): void {
      const target = event.target as Element;
      if (target && !target.closest('.dropdown-menu') && !target.closest('ion-button') && !target.closest('.search-container') && !target.closest('.tab')) {
        this.deactivateSearch();
      }
    }
  
    
    navigate(link: string, param?: string): void {
      if (param) {
        this.router.navigate([link], { queryParams: { activeTab: param } });
      } else {
        this.router.navigateByUrl(link);
      }
      
    }
  
    // UI State Management
    toggleIcons(): void {
      this.iconsVisible = !this.iconsVisible;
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

}
