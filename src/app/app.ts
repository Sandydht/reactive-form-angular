import { Component, signal } from '@angular/core';
import { MyFormComponent } from "./components/my-form-component/my-form-component";

@Component({
  selector: 'app-root',
  imports: [
    MyFormComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('reactive-form-angular');
}
