import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { HomePage } from './home.page';
import { HomePageRoutingModule } from './home-routing.module';
import { FamilyTreeComponent } from "../re-useable-components/family-tree/family-tree/family-tree.component";
import { TreeLayoutComponent } from '../re-useable-components/tree-layout/tree-layout/tree-layout.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePageRoutingModule,
    FamilyTreeComponent,
    TreeLayoutComponent
],
  declarations: [HomePage]
})
export class HomePageModule {}
