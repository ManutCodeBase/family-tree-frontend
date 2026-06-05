import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-chatbot',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './customer-chatbot.component.html',
  styleUrls: ['./customer-chatbot.component.scss'],
})
export class CustomerChatbotComponent {
 messages = [
  { from: 'user', text: 'Hello', time: '7:00am' },
  {
    from: 'bot',
     text: `<b>Hi Siyanda</b>, and welcome to the Our Family Tree Support Assistant.<br>
<b>Main Menu for Lembothe Family Tree</b><br>
I can assist you with the following options:<br>
1. View My Family Tree
2. Add a New Family Member
3. Edit Existing Member Info
4. Upload or View Documents
5. View Family Timeline
6.Nominate or Vote for Admin
7. Add a Life Event (Birth, Marriage, Death)
8. Request DNA or Heritage Kit
9. Manage Family Groups (Maternal, Paternal, etc.)
10. Message a Family Member
11. Report or Flag Incorrect Information
12. Merge Duplicate Profiles
13. Account Settings
14. Help and Tutorials<br>
<b>Select one of the above options.</b>`,
    time: '7:00am'
  },
  { from: 'user', text: '1', time: '7:01am' },
  {
    from: 'bot',
    text: `You've selected: <b>View My Family Tree</b><br>
Loading your family tree view...
Please wait while we fetch your data.<br>
Would you like to:
1. View the full tree
2. Search for a specific member
3. Filter by generation or surname
Reply with 1, 2, or 3.`,
    time: '7:01am'
  },
  { from: 'user', text: '2', time: '7:02am' },
  {
    from: 'bot',
    text: `Please enter the name of the family member you'd like to search for.`,
    time: '7:02am'
  },
  { from: 'user', text: 'Sibusiso Lembothe', time: '7:03am' },
  {
    from: 'bot',
    text: `Searching for "<b>Sibusiso Lembothe</b>"...<br>
Would you like to:
1. View Profile
2. Edit Info (admin only)
3. Add a Life Event
4. Go back to main menu
Reply with 1, 2, 3, or 4.`,
    time: '7:03am'
  }
];

  


  newMessage = '';

  constructor(private router: Router) {}

  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.messages.push({
      from: 'user',
      text: this.newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    this.newMessage = '';
  }

 
  navigate(link: string) {
    this.router.navigateByUrl(link);
  }
}
