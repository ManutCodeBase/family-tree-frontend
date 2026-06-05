import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingController } from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { SuccessRequestDocComponent } from 'src/app/re-useable-components/success-request-doc/success-request-doc.component';

@Component({
  selector: 'app-family-member-documents',
  templateUrl: './family-member-documents.component.html',
  styleUrls: ['./family-member-documents.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class FamilyMemberDocumentsComponent  implements OnInit {

  activeTab: string = 'public'; 
  showSearch: boolean = false;
  searchTerm: string = '';

  constructor(
    private router:Router,
    private loadingController: LoadingController,
    private modalController: ModalController
  ) { }

  selectTab(tab: string) {
    this.activeTab = tab;
  }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
  }

  documents = [
    { name: 'ID Document', route: '/fam-member-view-doc' },
    { name: 'Death Certificate', route: '/fam-member-view-doc' },
  ];

  get filteredDocuments() {
    if (!this.searchTerm) return this.documents;
    return this.documents.filter(doc =>
      doc.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  async requestAccess() {
    // Show loading spinner
    const loading = await this.loadingController.create({
      message: 'Sending request...',
      duration: 2000,
    });
    await loading.present();

    setTimeout(async () => {
      await loading.dismiss();
      const modal = await this.modalController.create({
        component: SuccessRequestDocComponent,
        cssClass: 'bottom-modal',
      });
      await modal.present();
    }, 2000);
  }
  

}
