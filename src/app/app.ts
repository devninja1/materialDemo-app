import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import {FullLayoutComponent} from './layout/full-layout/full-layout.component/full-layout.component';

@Component({
  selector: 'app-root',
  imports: [
     CommonModule,
     FullLayoutComponent
   ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
 
  ngOnInit(): void {
    console.log('App Component Initialized');
  }

}
