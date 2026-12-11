import { Component, Input } from '@angular/core';
import { SummaryPipe } from '../../pipes/summary-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [SummaryPipe, RouterLink],
  selector: 'app-blog-item-text',
  styleUrl: './blog-item-text.component.scss',
  templateUrl: './blog-item-text.component.html',
})
export class BlogItemTextComponent {
  @Input() text?: string;
  @Input() id ?: string;
}
