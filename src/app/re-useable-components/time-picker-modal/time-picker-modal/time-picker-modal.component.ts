import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';


@Component({
  selector: 'app-time-picker-modal',
  templateUrl: './time-picker-modal.component.html',
  styleUrls: ['./time-picker-modal.component.scss'],
  standalone: true,
  imports: [ IonicModule, FormsModule, CommonModule],
  providers: [DatePipe]
})
export class TimePickerModalComponent  implements OnInit {
  selectedTime: string | null = null;

  constructor(
    private modalController: ModalController,
  ) { }

  ngOnInit() {}

  onTimeChange(event: any) {
    this.selectedTime = event.detail.value;
  }

  confirm() {
    this.modalController.dismiss(this.selectedTime);
  }

  dismiss() {
    this.modalController.dismiss();
  }

}
