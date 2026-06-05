import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';  // <-- Import FormsModule

@Component({
  selector: 'app-help-support',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],  // <-- Add FormsModule here
  templateUrl: './help-support.component.html',
  styleUrls: ['./help-support.component.scss']
})
export class HelpSupportComponent {
  activeTab: 'faq' | 'contact' = 'faq';
  searchTerm: string = '';
  filteredFaqs: any[] = [];
  faqs: any[] = [
    { question: 'How do I manage my notifications?', answer: 'To manage notifications, go to "Settings", select "Notification Settings", and customize your preferences.' },
    { question: 'How do I start a guided meditation session?', answer: '..........' },
    { question: 'Can I export my family tree?', answer: '......................' },
    { question: 'How do I add photos and media to the tree?', answer: 'Tap a family member.....................' },
    { question: 'Is my data safe and private?', answer: 'Yes, we use encryption and privacy settings to ensure your information is secure.' }
  ];

  contactItems = [
    { icon: 'headset', label: 'Customer Services'},
    { icon: 'logo-whatsapp', label: 'WhatsApp' },
    { icon: 'globe', label: 'Website' },
    { icon: 'logo-facebook', label: 'Facebook' },
  ];

  handleContactClick(label: string) {
    if (label === 'Customer Services') {
      this.router.navigateByUrl('/customer-chatbot');
    } else if (label === 'WhatsApp') {
      const phone = '27670662591';
      const message = 'Hi, I need help';
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    } else if (label === 'Website') {
      const url = 'https://example.com';
      window.open(url, '_blank');
    } else if (label === 'Facebook') {
      const url = 'https://www.facebook.com/SindiMahaye';
      window.open(url, '_blank');
    }
  }
  
  
  
  

  constructor(private router: Router) {
    this.filteredFaqs = this.faqs;
  }

  selectedFaqIndex: number = -1;


  toggleTab(tab: 'faq' | 'contact') {
    this.activeTab = tab;
  }

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

  filterFaq() {
    if (this.searchTerm.trim() === '') {
      this.filteredFaqs = this.faqs;
    } else {
      this.filteredFaqs = this.faqs.filter(faq => 
        faq.question.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }
}
