import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-blog-item-image',
  styleUrl: './blog-item-image.component.scss',
  templateUrl: './blog-item-image.component.html',
})
export class BlogItemImageComponent {
  @Input() image?: string;
}
