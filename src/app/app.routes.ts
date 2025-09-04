import { Routes } from '@angular/router';
import { PRODUCTLISTComponent } from './productlist/productlist.component';
import { PRODUCTDETAILSComponent } from './productDetails/productdetails.component';
import { HOMEComponent } from './Home/home.component';



export const routes: Routes = [
    {path: '', component: HOMEComponent},
    {path: 'productlist', component: PRODUCTLISTComponent},
    {path: 'productdetails/:id', component: PRODUCTDETAILSComponent}
];