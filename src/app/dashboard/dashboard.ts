import { Component } from '@angular/core';
import { AddData } from './add-data/add-data';
import { Data } from './data/data';

@Component({
  selector: 'app-dashboard',
  imports: [AddData, Data],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {}
