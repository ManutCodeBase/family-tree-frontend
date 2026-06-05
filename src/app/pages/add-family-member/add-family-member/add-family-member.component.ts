import { Component, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatepickerModalComponent } from 'src/app/re-useable-components/datepicker-modal/datepicker-modal.component';
import { SuccessAddFmailyMemberComponent } from 'src/app/re-useable-components/success-add-family-member/success-add-fmaily-member/success-add-fmaily-member.component';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-family-member',
  templateUrl: './add-family-member.component.html',
  styleUrls: ['./add-family-member.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  providers: [DatePipe]
})
export class AddFamilyMemberComponent implements OnInit {
  selectedDate: string | null = null;
  startDate: string | null = null;
  endDate: string | null = null;
  currentStep: string = 'personal';
  educationList: any[] = [{ qualification: '', institutions: '', fieldOfStudy: '', achievements: '' }];
  isEmployed: string = '';
  employmentType: string = '';
  employmentSections: any[] = [];

  uploadedFileBase64: string | null = null;
  uploadedFileName: string | null = null;
  previewImage: string | null = null;

  spouseList = [
    { name: '', birthDate: '', relationship: '', disability: '' }
  ];

  childrenList = [
    { name: '', birthDate: '', gender: '', otherParent: '' }
  ];

  constructor(
    private loadingController: LoadingController,
    private datePipe: DatePipe,
    private modalController: ModalController,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit() {}

  triggerFileInput() {
    const inputElement = document.getElementById('fileUploadInput') as HTMLInputElement;
    if (inputElement) {
      inputElement.click();
    }
  }

  handleFileInput(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.uploadedFileName = file.name;

      const reader = new FileReader();
      reader.onload = () => {
        this.uploadedFileBase64 = reader.result as string;

        if (file.type.startsWith('image/')) {
          this.previewImage = reader.result as string;
        }
      };
      reader.readAsDataURL(file);
    }
  }

  goBack() {
    switch (this.currentStep) {
      case 'personal':
        this.location.back();
        break;
      case 'education':
        this.currentStep = 'personal';
        break;
      case 'placeOfEmployment':
        this.currentStep = 'education';
        break;
      case 'familyBackground':
        this.currentStep = 'placeOfEmployment';
        break;
      case 'biography':
        this.currentStep = 'familyBackground';
        break;
      case 'familyMembers':
        this.currentStep = 'biography';
        break;
      case 'addresses':
        this.currentStep = 'familyMembers';
        break;
      case 'additionalInfo':
        this.currentStep = 'addresses';
        break;
      default:
        this.location.back();
        break;
    }
  }

  addEducation() {
    this.educationList.push({ qualification: '', institutions: '', fieldOfStudy: '', achievements: '' });
  }

  removeEducation(index: number) {
    if (this.educationList.length > 1) {
      this.educationList.splice(index, 1);
    }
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

  removeEmploymentSection(index: number) {
    if (this.employmentSections.length > 0) {
      this.employmentSections.splice(index, 1);
    }
  }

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

  steps = [
    'personal', 'education', 'placeOfEmployment', 'familyBackground',
    'biography', 'familyMembers', 'addresses', 'additionalInfo'
  ];

  isStudent: boolean = false; 

  studentDetails = {
    institution: '',
    fieldOfStudy: '',
    yearOfCompletion: null
  };

  parentFatherName: string = '';
  parentMotherName: string = '';

  siblingsList = [
    {
      name: '',
      birthDate: '',
      gender: '',
      disability: '',
      father: '',
      mother: ''
    }
  ];

  // Adding Spouse
  addSpouse() {
    this.spouseList.push({
      name: '',
      birthDate: '',
      relationship: '',
      disability: ''
    });
  }

  // Removing Spouse
  removeSpouse(index: number) {
    if (this.spouseList.length > 1) {
      this.spouseList.splice(index, 1);
    }
  }

  // Adding Child
  addChild() {
    this.childrenList.push({
      name: '',
      birthDate: '',
      gender: '',
      otherParent: ''
    });
  }

  // Removing Child
  removeChild(index: number) {
    if (this.childrenList.length > 1) {
      this.childrenList.splice(index, 1);
    }
  }

  get fatherOptions(): string[] {
    return this.parentFatherName ? [this.parentFatherName, 'Other'] : ['Other'];
  }

  get motherOptions(): string[] {
    return this.parentMotherName ? [this.parentMotherName, 'Other'] : ['Other'];
  }

  addSibling() {
    this.siblingsList.push({
      name: '',
      birthDate: '',
      gender: '',
      disability: '',
      father: this.parentFatherName || 'Other',
      mother: this.parentMotherName || 'Other'
    });
  }

  removeSibling(index: number) {
    if (this.siblingsList.length > 1) {
      this.siblingsList.splice(index, 1);
    }
  }

  updateSiblingsWithParents() {
    this.siblingsList.forEach((sibling) => {
      if (!sibling.father || sibling.father === 'Other') {
        sibling.father = this.parentFatherName || 'Other';
      }
      if (!sibling.mother || sibling.mother === 'Other') {
        sibling.mother = this.parentMotherName || 'Other';
      }
    });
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
    console.log('Spouse List:', this.spouseList);
    console.log('Children List:', this.childrenList);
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
