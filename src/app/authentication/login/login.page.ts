import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder,  Validators, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, ReactiveFormsModule] 
})
export class LoginPage implements OnInit {

  loginForm!: FormGroup;
  passwordVisible: boolean = false;

  constructor(
    private router: Router,
    private toastController: ToastController,
    private loadingController: LoadingController,
    private formBuilder: FormBuilder
  ) {
    
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]], 
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {}

  togglePassword() {
    this.passwordVisible = !this.passwordVisible;
  }

  markTouched(controlName: string) {
    const control = this.loginForm.get(controlName);
    if (control) {
      control.markAsTouched();
    }
  }

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

  async login() {
    if (this.loginForm.invalid) {
      this.showToast('Please fill in all fields correctly.');
      return;
    }
  
    const email = this.loginForm.get('email')?.value;
    let role = 'Family-Member';
  
    if (email === 'admin@familytree.com') {
      role = 'Admin';
    } else if (email === 'researcher@familytree.com') {
      role = 'Researcher';
    }
  
    const loading = await this.loadingController.create({
      message: 'Loading...',
      duration: 2000,
    });
  
    await loading.present();
  
    loading.onDidDismiss().then(() => {
      localStorage.setItem('userRole', role);
  
      if (role === 'Admin') {
        this.router.navigateByUrl('/admin-home');
      } else if (role === 'Researcher') {
        this.router.navigateByUrl('/researcher-home');
      } else {
        this.router.navigateByUrl('/home');
      }
    });
  }
  

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }

}
