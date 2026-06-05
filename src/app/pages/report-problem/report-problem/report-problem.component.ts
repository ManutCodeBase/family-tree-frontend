import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-report-problem',
  templateUrl: './report-problem.component.html',
  styleUrls: ['./report-problem.component.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
  standalone: true,
})
export class ReportProblemComponent  implements OnInit {

  selectedProblem: string = '';

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link);
  }


}
