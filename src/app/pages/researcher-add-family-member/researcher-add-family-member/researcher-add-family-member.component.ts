import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';
import { SuccessAddFmailyMemberComponent } from 'src/app/re-useable-components/success-add-family-member/success-add-fmaily-member/success-add-fmaily-member.component';
import { SuccessAddResearcherMemberComponent } from 'src/app/re-useable-components/success-add-researcher-member/success-add-researcher-member/success-add-researcher-member.component';

@Component({
  selector: 'app-researcher-add-family-member',
  templateUrl: './researcher-add-family-member.component.html',
  styleUrls: ['./researcher-add-family-member.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  providers:[DatePipe]
})
export class ResearcherAddFamilyMemberComponent  implements OnInit {
  selectedDate: string | null = null;
  startDate: string | null = null;
  endDate: string | null = null;
  currentStep: string = 'personal';
  educationList: any[] = [{ qualification: '', institutions: '', fieldOfStudy: '', achievements: '' }];
  isEmployed: string = ''; 
  employmentType: string = ''; // Track the selected employment type

   // Initialize employment sections array
   employmentSections: any[] = [];

  constructor(
    private router:Router,
    private loadingController:LoadingController,
    private datePipe:DatePipe,
    private modalController:ModalController,
  ) { }

  addEducation() {
    this.educationList.push({ qualification: '', institutions: '', fieldOfStudy: '', achievements: '' });
  }

  addEmploymentSection() {
    this.employmentSections.push({
      isEmployed: '',
      jobTitle: '',
      companyName: '',
      industry: '',
      employmentType: '',
      startDate: '',
      endDate: ''
    });
  }

  removeEducation(index: number) {
    if (this.educationList.length > 1) {
      this.educationList.splice(index, 1);
    }
  }

  removeEmploymentSection(index: number) {
    if (this.employmentSections.length > 0) {
      this.employmentSections.splice(index, 1);
    }
  }

  ngOnInit() {}

  familyMemberData: any = {
    surname: '',
    fullName: '',
    birthDate: '',
    idNumber: '',
    placeOfBirth: '',
    gender: '',
    race: '',
    disability: '',
    contactNumber: '',
    educationLevel: '',
    institutions: '',
    fieldOfStudy: '',
    achievements: '',
    familyBackground: '',
    biography: '',
    familyMembers: '',
    addresses: '',
    additionalInfo: '',
  };

  steps = ['personal', 'education', 'placeOfEmployment', 'familyBackground', 'biography', 'familyMembers', 'addresses', 'additionalInfo', ];

  navigate(link: string){
    this.router.navigateByUrl(link);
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
        this.startDate = this.datePipe.transform(result.data, 'd MMMM y'); 
        this.endDate = this.datePipe.transform(result.data, 'd MMMM y'); 
      }
    });
    await modal.present();
  }

  nextStep() {
    const currentIndex = this.steps.indexOf(this.currentStep);
    if (currentIndex < this.steps.length - 1) {
      this.currentStep = this.steps[currentIndex + 1];
    } else {
      this.submitForm();
    }
  }

  previousStep() {
    const currentIndex = this.steps.indexOf(this.currentStep);
    if (currentIndex > 0) {
      this.currentStep = this.steps[currentIndex - 1];
    }
  }

  async submitForm() {
    const loading = await this.loadingController.create({
      message: 'Adding family member...',
      spinner: 'crescent',
      duration: 2000,
    });
    await loading.present();

    setTimeout(async () => {
      await loading.dismiss();
  
      const modal = await this.modalController.create({
        component: SuccessAddFmailyMemberComponent,
        cssClass: 'bottom-modal',
        backdropDismiss: true,
      });
  
      await modal.present();
    }, 2000);
  
    console.log('Final Submitted Data:', this.familyMemberData);
  }


  async openEmployemntDatePicker(field: 'start' | 'end') {
    if (this.employmentType === 'full-time' && field === 'end') {
      return; 
    }
    const modal = await this.modalController.create({
      component: DatepickerModalComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true,
    });
    modal.onDidDismiss().then((result) => {
      if (result.data) {
        const formattedDate = this.datePipe.transform(result.data, 'd MMMM y');
        if (field === 'start') {
          this.startDate = formattedDate;
        } else {
          this.endDate = formattedDate;
        }
      }
    });
    await modal.present();
  }

  onEmploymentTypeChange(event: any) {
    this.employmentType = event.detail.value;
    if (this.employmentType === 'full-time') {
      this.endDate = null;
    }
  }

}
