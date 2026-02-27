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
  protected cnt:number=this.roundTo(this.getRandomInt(0,3));
  protected arr:Array<number>=new Array(this.cnt);
  protected getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
protected roundTo(num: number, decimals: number = 0): number {
  const multiplier = Math.pow(10, decimals);
  return Math.round(num * multiplier) / multiplier;
}
}
