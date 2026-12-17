import { Component } from '@angular/core';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  quickbuck = ['Angular 22', 'Node.js', 'MongoDB', 'Mongoose', 'Signals', 'SSR'];
  elevate = ['Angular 22', 'SSR', 'Signals'];
  frontEnd = ['Angular', 'Typescript', 'Bootstrap 5', 'Tailwind CSS'];
  backEnd = ['Node.js', 'Express', 'MongoDB', 'SQL Server', '.Net', 'Mongoose','Python'];
  tools = ['Vitest', 'Git', 'Figma'];
  technologyCards = [
    {
      label: 'Angular + SSR',
      content: 'Prerendered pages for fast loads and search.',
    },
    { label: 'Signals and zoneless', content: 'Modern change detection, no zone.js.' },
    {label:"Lighthouse scores", content:"Lighthouse (mobile): Performance 96 · Accessibility 95 · Best Practices 100 · SEO 100 - tested on 12/18/2026"},
    {label:"Tests and accessibility", content:"Unit tests, keyboard navigation, dark mode."}
  ];
}
