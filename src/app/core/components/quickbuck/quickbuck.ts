import { Component } from '@angular/core';
import { Navbar } from '../../../shared/navbar/navbar';

@Component({
  selector: 'app-quickbuck',
  imports: [Navbar],
  templateUrl: './quickbuck.html',
  styleUrl: './quickbuck.css',
})
export class Quickbuck {
  quickbuckFeatures = ['Angular 22', 'Node.js', 'Express', 'MongoDB', 'WebSocket'];
  quickbuckArch = ['Angular 22 app', 'Node.js + Express API', 'MongoDB via Mongoose'];
  version = [
    { label: 'v1', content: 'Angular 17, .NET, SQL Server. It had bugs, so I rebuilt it.' },
    {
      label: 'v2',
      content: 'Angular 22, Node.js, MongoDB, Mongoose. Cleaner structure and easier debugging.',
    },
  ];
}
