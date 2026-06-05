import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-datepicker-modal',
  templateUrl: './datepicker-modal.component.html',
  styleUrls: ['./datepicker-modal.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class DatepickerModalComponent  implements OnInit {
  selectedDate: string | null = null;

  constructor(
    private modalController:ModalController
  ) { }

  onDateSelected(event: any) {
    this.selectedDate = event.detail.value;
    this.dismiss();
  }

  dismiss() {
    this.modalController.dismiss(this.selectedDate);
  }

  ngOnInit() {}

}
