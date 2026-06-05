import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-add-memory',
  templateUrl: './add-memory.component.html',
  styleUrls: ['./add-memory.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class AddMemoryComponent  implements OnInit {

  constructor( private router:Router) { }

  ngOnInit() {}

  navigate(link: string){
    this.router.navigateByUrl(link);
  }

}
