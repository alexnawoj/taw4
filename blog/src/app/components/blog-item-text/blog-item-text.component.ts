import { Component, Input } from '@angular/core';
import { SummaryPipe } from '../../pipes/summary-pipe';

@Component({
  imports: [SummaryPipe],
  selector: 'app-blog-item-text',
  styleUrl: './blog-item-text.component.scss',
  templateUrl: './blog-item-text.component.html',
})
export class BlogItemTextComponent {
  @Input() text?: string;
}
