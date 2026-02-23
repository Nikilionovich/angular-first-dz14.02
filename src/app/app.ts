import { Component, signal } from '@angular/core';

@Component({
  //наш тег, через который мы сможем вставить компонент
  //<app-root></app-root>
  selector: 'app-root',
  //шаблон (представление) страницы
  templateUrl: './app.html',
  
  standalone: false,
  //файл стиля
  styleUrl: './app.css',
})
export class App {
  protected title: string = 'Свойство, которое будет доступно в представлении';
  protected groupName: string = 'PX3023';
  protected someImageFromClass: string = this.randImage();

  //методы, которые можно вызывать в представлении
  // <img src="{{ randImage() }}" alt="logo" />
  protected randImage(): string {
    return Math.random() > 0.5 ? '/img/ng+ts.png' : '/img/some.jpg';
  }

  // <h4>Mark0: {{ randInt(1, 10) }}</h4>
  protected randInt(min: number, max: number): number {
    return +(min + Math.random() * (max - min + 1)).toFixed(0);
  }
}
