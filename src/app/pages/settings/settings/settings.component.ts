import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, LoadingController, ModalController, AlertController } from '@ionic/angular';
import { DeleteAccountModalComponent } from 'src/app/re-useable-components/success-delete-account/delete-account-modal/delete-account-modal.component';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class SettingsComponent implements OnInit {
  searchActivated: boolean = false;
  searchTerm: string = '';
  role: string = 'Family-Member';

  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private modalController: ModalController,
    private alertController: AlertController
  ) {}

  settingsOptions = [
    { category: 'Account', label: 'Edit Profile', link: '', icon: 'assets/new-green-profile-icon.svg' },
    { category: 'Security', label: 'Security', link: '', icon: 'assets/new_green_security-icon.svg' },
    { category: 'Account', label: 'Notifications', link: '', icon: 'assets/new_green_notifications-icon.svg' },
    { category: 'Account', label: 'Privacy Policy', link: '', icon: 'assets/new_green_lock_icon.svg' },
    { category: 'Support & About', label: 'Accessibility', link: '', icon: 'assets/new_green_accessibility_icon.svg' },
    { category: 'Support & About', label: 'Help & Support', link: '', icon: 'assets/new_help_and_support_icon.svg' },
    { category: 'Support & About', label: 'Terms & Conditions', link: '', icon: 'assets/new_green_tems_and_policies.svg' },
    { category: 'Action', label: 'Report a problem', link: '', icon: 'assets/icon/report-icon.svg' },
    { category: 'Actions', label: 'Log out', link: '', icon: 'assets/new_green_icon_logout.svg' }
  ];
  

  ngOnInit() {
    this.getUserRole();
  }

  getUserRole() {
    this.role = localStorage.getItem('userRole') || 'Family-Member';
  }

  filteredOptions = [...this.settingsOptions];

  navigate(link: string, label: string) {
    if (label === 'Log out') {
      this.logout();
    } else if (label === 'Edit Profile') {
      if (this.role === 'Family-Member') {
        this.router.navigateByUrl('/edit-profile');
      } else if (this.role === 'Researcher') {
        this.router.navigateByUrl('/researcher-profile');
      } else {
        this.router.navigateByUrl('/admin-profile');
      }
    } else if (label === 'Notifications') {
      if (this.role === 'Family-Member') {
        this.router.navigateByUrl('/setting-notifications');
      } else if (this.role === 'Researcher') {
        this.router.navigateByUrl('/researcher-Notifications');
      } else {
        this.router.navigateByUrl('/admin-notifications');
      }
      
    }else if (label === 'Accessibility'){
      this.router.navigateByUrl('/accessibility');
    }else if (label ==='Notifications'){
      this.router.navigateByUrl('/notification-settings');
    } else if(label === 'Security'){
      this.router.navigateByUrl('/security');
    }
    else if (label === 'Terms & Conditions') {
      this.router.navigateByUrl('/terms-conditions');
    } else if (label === 'Privacy Policy') {
      this.router.navigateByUrl('/privacy-policy');
    } else if (label === 'Help & Support') {
      this.router.navigateByUrl('/help-support');
    } else if (label === 'home') {
      if (this.role === 'Family-Member') {
        this.router.navigateByUrl('/home');
      } else if (this.role === 'Researcher') {
        this.router.navigateByUrl('/researcher-home');
      } else {
        this.router.navigateByUrl('/admin-home');
      }
    } else if (link) {
      this.router.navigateByUrl(link);
    }
  }
  

  navigateToHome() {
    if (this.role === 'Admin') {
      this.router.navigate(['/admin-home']);
    } else {
      this.router.navigate(['/home']);
    }
  }

  async deleteAccount() {
    const alert = await this.alertController.create({
      header: 'Confirm Logout',
      message: 'Are you sure you want to delete your account?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Account deletion canceled');
          }
        },
        {
          text: 'Yes',
          handler: async () => {
            const loading = await this.loadingController.create({
              message: 'Deleting account...',
              duration: 2000
            });
            await loading.present();

            setTimeout(async () => {
              await loading.dismiss();
              this.openDeleteAccountModal();
            }, 2000);
          }
        }
      ]
    });
    await alert.present();
  }

  async openDeleteAccountModal() {
    const modal = await this.modalController.create({
      component: DeleteAccountModalComponent,
      cssClass: 'bottom-modal',
      backdropDismiss: true
    });
    await modal.present();
  }

  activateSearch(): void {
    this.searchActivated = true;
    console.log('Search activated:', this.searchActivated);
  }

  async logout() {
    const alert = await this.alertController.create({
      header: 'Confirm Logout',
      message: 'Are you sure you want to logout?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Logout canceled');
          }
        },
        {
          text: 'Yes',
          handler: async () => {
            const loading = await this.loadingController.create({
              message: 'Logging out...',
              duration: 2000
            });
            await loading.present();
            setTimeout(() => {
              loading.dismiss();
              this.router.navigateByUrl('/login');
            }, 2000);
          }
        }
      ]
    });

    await alert.present();
  }

  filterSettings() {
    if (!this.searchTerm) {
      this.filteredOptions = [...this.settingsOptions];
    } else {
      this.filteredOptions = this.settingsOptions.filter(option =>
        option.label.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  
}
