import { Component, OnInit } from '@angular/core';
import {animate, state, style, transition, trigger} from '@angular/animations';
import {CarService} from '../car.service';
import {Car} from '../domain/car';

@Component({
  selector: 'app-table-row-expansion-demo',
  templateUrl: './table-row-expansion-demo.component.html',
  animations: [
    trigger('rowExpansionTrigger', [
      state('void', style({
        transform: 'translateX(-10%)',
        opacity: 0
      })),
      state('active', style({
        transform: 'translateX(0)',
        opacity: 1
      })),
      transition('* <=> *', animate('400ms cubic-bezier(0.86, 0, 0.07, 1)'))
    ])
  ]
})
export class TableRowExpansionDemoComponent implements OnInit {

  cars: Car[];
  cars2: Car[];

  cols: any[];

  constructor(private carService: CarService) { }

  ngOnInit() {
    this.carService.getCarsSmall().then(cars => this.cars = cars);
    this.carService.getCarsSmall().then(cars => this.cars2 = cars.slice(0, 2));

    this.cols = [
      { field: 'vin', header: 'Vin' },
      { field: 'year', header: 'Year' },
      { field: 'brand', header: 'Brand' },
      { field: 'color', header: 'Color' }
    ];
  }

  getRowData(rowData: Car) {
    if(!rowData.details) {
      rowData.isLoadingDetails = true;
      setTimeout(() => {
        rowData.details = [
          {"brand": "VW", "year": 2012, "color": "Orange", "vin": "dsad231ff"},
          {"brand": "Audi", "year": 2011, "color": "Black", "vin": "gwregre345"},
          {"brand": "Renault", "year": 2005, "color": "Gray", "vin": "h354htr"},
        ];
        rowData.isLoadingDetails = false;
      }, 1000);
    }
  }
}
