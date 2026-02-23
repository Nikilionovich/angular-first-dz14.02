import { Component } from '@angular/core';

@Component({
  selector: 'app-csgo',
  standalone: false,
  templateUrl: './csgo.html',
  styleUrl: './csgo.css',
})
export class Csgo {
protected arrnamegame:Array<string>=["Counter-Strike 2","Dota 2","PUBG: BATTLEGROUNDS"]
protected online:number=this.getRandomInt(0,100000)
protected h24peak:number=this.getRandomInt(0,1000000)
protected imgurl:Array<string>=["https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/capsule_231x87.jpg?t=1771710195","https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/570/capsule_231x87.jpg?t=1771632734","https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/578080/14f42ab797699a9c9f137fda66582d8776da4330/capsule_231x87.jpg"]
protected getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
}
