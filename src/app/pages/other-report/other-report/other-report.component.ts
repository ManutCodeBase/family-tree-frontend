import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-other-report',
  templateUrl: './other-report.component.html',
  styleUrls: ['./other-report.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class OtherReportComponent  implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }

}
