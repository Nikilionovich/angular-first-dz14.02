import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Csgo } from './csgo/csgo';
import { Ozonps } from './ozonps/ozonps';

@NgModule({
  //декларируем перечень компонентов
  declarations: [App, Csgo, Ozonps],
  //импорт модулей. Пока здесь базовый лишь
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  //корневой компонент, с которого начнётся рендер в index.html
  bootstrap: [App],
})
export class AppModule {}
