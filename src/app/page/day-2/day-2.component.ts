import { Component } from '@angular/core';

@Component({
  selector: 'app-day-2',
  templateUrl: './day-2.component.html',
  styleUrls: ['./day-2.component.css'],
})
export class Day2Component {
  count = 0;
  increment() {
    this.count++;
  }
  decrement() {
    if (this.count > 0) {
      this.count--;
    }
  }

  reset() {
    this.count = 0;
  }
}
