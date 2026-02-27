import { Component } from '@angular/core';
@Component({
  selector: 'app-ozonps',
  standalone: false,
  templateUrl: './ozonps.html',
  styleUrl: './ozonps.css',
})
export class Ozonps {
  protected price:number=this.getRandomInt(10,5000);
  protected discount:number=this.roundTo(this.getRandomInt(10,this.price)/this.price*100);
protected redprice:number=this.roundTo(this.discount*this.price/100);
protected count:number=this.getRandomInt(2,100);
protected arrnameitem:Array<string>=["Комплект трусов боксеры Calvin Klein Jeans","Комплект трусов шорты RUSCOTTON Семейные,","Комплект трусов боксеры GHLDIN KLDIN FOR MEN"];
protected arrimgitem:Array<string>=["https://ir-3.ozone.ru/s3/multimedia-1-l/wc300/7181551137.jpg","https://ir-3.ozone.ru/s3/multimedia-1-x/wc300/9077627985.jpg","https://ir-3.ozone.ru/s3/multimedia-1-b/wc300/8490950363.jpg"]
protected getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
protected roundTo(num: number, decimals: number = 0): number {
  const multiplier = Math.pow(10, decimals);
  return Math.round(num * multiplier) / multiplier;
}
}