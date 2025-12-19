import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartComponent } from './page/day-12/cart/cart.component';
import { ProductComponent } from './page/day-12/product/product.component';
import { Day2Component } from './page/day-2/day-2.component';
import { Day3Component } from './page/day-3/day-3.component';
import { Day4Component } from './page/day-4/day-4.component';
import { Day6Component } from './page/day-6/day-6.component';
import { Day8Component } from './page/day-8/day-8.component';
import { Day9Component } from './page/day-9/day-9.component';
import { UserComponent } from './page/day-7/user/user.component';
import { UserAddComponent } from './page/day-7/user-add/user-add.component';
import { UserDeleteComponent } from './page/day-7/user-delete/user-delete.component';
import { UserEditComponent } from './page/day-7/user-edit/user-edit.component';

const routes: Routes = [
  {
    path: 'day2',
    component: Day2Component,
  },
  {
    path: 'day3',
    component: Day3Component,
  },
  {
    path: 'day4',
    component: Day4Component,
  },
  {
    path: 'day6',
    component: Day6Component,
  },
  {
    path: 'user',
    component: UserComponent,
  },
  {
    path: 'useradd',
    component: UserAddComponent,
  },
  {
    path: 'userdelete/:id',
    component: UserDeleteComponent,
  },
  {
    path: 'useredit/:id',
    component: UserEditComponent,
  },
  {
    path: 'day8',
    component: Day8Component,
  },
  {
    path: 'day9',
    component: Day9Component,
  },
  {
    path: 'day12',
    component: ProductComponent,
  },
  {
    path: 'cart',
    component: CartComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
