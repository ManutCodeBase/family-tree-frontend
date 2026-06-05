import { Component, OnInit, HostListener, ViewChild, ElementRef } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ResearcherTreeDiagramComponent } from "../../../re-useable-components/researcher-tree-diagram/researcher-tree-diagram.component";

@Component({
  selector: 'app-reseacher-home',
  templateUrl: './reseacher-home.component.html',
  styleUrls: ['./reseacher-home.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, ResearcherTreeDiagramComponent]
})
export class ReseacherHomeComponent implements OnInit {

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
    private loadingController: LoadingController,
    private toastController: ToastController
  ) { }

  ngOnInit() { }

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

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

    const listContainer = document.querySelector('.search-list-container') as HTMLElement;
    const listContainerRect = listContainer.getBoundingClientRect();

    let dropdownLeft = buttonRect.left + window.scrollX;
    let dropdownTop = buttonRect.bottom + window.scrollY + 10;

    if (dropdownLeft + dropdownWidth > listContainerRect.right) {
      dropdownLeft = listContainerRect.right - dropdownWidth - 10;
    }

    if (dropdownTop + dropdownHeight > listContainerRect.bottom) {
      dropdownTop = buttonRect.top + window.scrollY - dropdownHeight - 10;
      if (dropdownTop < listContainerRect.top) {
        dropdownTop = listContainerRect.top + 30;
      }
    }

    dropdown.style.left = `${dropdownLeft}px`;
    dropdown.style.top = `${dropdownTop}px`;
  }

  getDropdownOptions(item: string): string[] {
    return this.isPinned(item)
      ? ['Unpin Search', 'Delete Search']
      : ['Save Search', 'Pin Search', 'Delete Search'];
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

  activateSearch(): void {
    this.searchActivated = true;
  }

  deactivateSearch(): void {
    this.searchActivated = false;
  }

  switchTab(tabName: string): void {
    this.activeTab = tabName;
    console.log('Active tab:', this.activeTab);
  }
  segmentChanged(segment: string): void {
    this.selectedSegment = segment;
    this.activeTab = segment === 'recents' ? 'Recents' : 'Saved';
  }
  
  isSelected(option: string): boolean {
    return this.selectedOption === option;
  }
  

  
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event): void {
    const target = event.target as Element;
    if (target && !target.closest('.dropdown-menu') && !target.closest('ion-button') && !target.closest('.search-container') && !target.closest('.tab')) {
      this.deactivateSearch();
    }
  }


  closeSearch() {
    this.searchActivated = false;
    this.dropdownOpen = '';
  }
}
