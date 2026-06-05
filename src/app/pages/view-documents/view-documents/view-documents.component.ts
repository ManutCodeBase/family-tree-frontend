import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular'; 
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-documents',
  templateUrl: './view-documents.component.html',
  styleUrls: ['./view-documents.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ViewDocumentsComponent  implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {}

  navigate(link:string){
    this.router.navigateByUrl(link)
  }

}
