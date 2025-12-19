import { ProductComponent } from './page/day-12/product/product.component';
import { CartComponent } from './page/day-12/cart/cart.component';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { LayoutComponent } from './layout/layout.component';
import { Day12Component } from './page/day-12/day-12.component';
import { Day9Component } from './page/day-9/day-9.component';
import { FooterComponent } from './layout/footer/footer.component';
import { Day2Component } from './page/day-2/day-2.component';
import { Day3Component } from './page/day-3/day-3.component';
import { Day4Component } from './page/day-4/day-4.component';
import { Day6Component } from './page/day-6/day-6.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UserAddComponent } from './page/day-7/user-add/user-add.component';
import { UserComponent } from './page/day-7/user/user.component';
import { UserDeleteComponent } from './page/day-7/user-delete/user-delete.component';
import { UserEditComponent } from './page/day-7/user-edit/user-edit.component';
import {HttpClientModule} from '@angular/common/http'


@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    NavbarComponent,
    FooterComponent,
    Day12Component,
    Day9Component,
    ProductComponent,
    CartComponent,
    Day2Component,
    Day3Component,
    Day4Component,
    Day6Component,
    UserAddComponent,
    UserComponent,
    UserDeleteComponent,
    UserEditComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
