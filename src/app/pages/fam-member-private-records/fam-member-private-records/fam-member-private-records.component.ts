import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fam-member-private-records',
  templateUrl: './fam-member-private-records.component.html',
  styleUrls: ['./fam-member-private-records.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class FamMemberPrivateRecordsComponent  implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

}
