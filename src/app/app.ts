import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first');

  name = "Habeebah"
  level = 3
  check = true

  students =["John", "Jane", "Doe", "Smith", "Alice", "Bob"]

  users = [
    { name: "John", age: 25 },
    { name: "Jane", age: 30 },
    { name: "Doe", age: 22 },
    { name: "Smith", age: 28 },
    { name: "Alice", age: 27 },
    { name: "Bob", age: 24 }
  ]

  getName() {
    this.name = " Yusuf Habeebah"
  }
}
