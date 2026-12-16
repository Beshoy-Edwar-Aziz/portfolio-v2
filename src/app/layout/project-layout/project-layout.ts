import { Component } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-project-layout',
  imports: [Navbar,RouterOutlet],
  templateUrl: './project-layout.html',
  styleUrl: './project-layout.css',
})
export class ProjectLayout {}
