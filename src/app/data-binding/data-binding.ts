import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  message = "Data Binding Demonstration!";
  title = "Character Showcase Application";
  description = "This application lets you introduce and name a featured character!";
  imageURL = "https://media.istockphoto.com/id/1927293012/vector/cute-yellow-and-blue-robot.jpg?s=612x612&w=0&k=20&c=yz-GVpHq_IRpLfFnDRhXs0GpNiJMeA0oR8eIY2KI7yY=";

  w = 250;
  h = 250;
  altText = "Cute Robot Character";

  textColor = "blue";
  ishighlight = true;
  bgImage = true;

  yourName = "";

  studentName = "Micko de Dios";
  score = 95;

  imageUrl = "https://t3.ftcdn.net/jpg/17/16/08/84/360_F_1716088404_i3tG6qzED0qofOf97NfwZ8o1FiHR7Ayn.jpg";
  isDisabled = true;

  colSpanValue = 3;
  isPassing = true;

  boxColor = "purple";
  boxSize = "150px";

  count = 0;

  increment() {
    this.count++;
  }

  decrement() {
    if (this.count > 0) {
      this.count--;
    }
  }
}
