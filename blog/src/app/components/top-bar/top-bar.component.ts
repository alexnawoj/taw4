import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-top-bar',
  styleUrl: './top-bar.component.scss',
  templateUrl: './top-bar.component.html',
})
export class TopBarComponent {}