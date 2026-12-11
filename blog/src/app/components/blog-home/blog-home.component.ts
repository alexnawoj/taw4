import { Component, OnInit } from '@angular/core';
import { BlogComponent } from '../blog/blog.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  imports: [BlogComponent, SearchBarComponent],
  standalone: true,
  selector: 'app-blog-home',
  styleUrl: './blog-home.component.scss',
  templateUrl: './blog-home.component.html',
})
export class BlogHomeComponent implements OnInit {

  public filterText: string = "";

  constructor() {}

  ngOnInit(): void {}

  getName($event: string): void {
    this.filterText = $event;
  }
}
