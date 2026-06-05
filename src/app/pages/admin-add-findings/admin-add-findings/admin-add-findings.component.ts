import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { LoadingController, ModalController, ToastController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';

@Component({
  selector: 'app-admin-add-findings',
  templateUrl: './admin-add-findings.component.html',
  styleUrls: ['./admin-add-findings.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  providers:[DatePipe]
})
export class AdminAddFindingsComponent  implements OnInit {
  selectedDate: string | null = null;
  currentStep: string = 'personal';
  selectedFile: File | null = null;
  @ViewChild('fileInput') fileInput!: ElementRef;

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private datePipe:DatePipe,
    private modalController:ModalController,
    private toastController:ToastController
  ) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

  async openDatePicker() {
    const modal = await this.modalController.create({
      component: DatepickerModalComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
    modal.onDidDismiss().then((result) => {
      if (result.data) {
        this.selectedDate = this.datePipe.transform(result.data, 'd MMMM y'); 
      }
    });
    await modal.present();
  }

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      console.log('Selected file:', this.selectedFile);
    }
  }

  async save() {
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000 
    });
  
    await loading.present();
    await loading.onDidDismiss();

    const toast = await this.toastController.create({
      message: 'Successfully added',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
  
    await toast.present().then(()=>{
      this.router.navigateByUrl('/admin-research-projects')
    })
  }

  reloadPage() {
    location.reload();
  }

}
