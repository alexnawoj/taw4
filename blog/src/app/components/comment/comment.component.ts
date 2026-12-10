import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-comment',
  styleUrl: './comment.component.scss',
  templateUrl: './comment.component.html',
})
export class CommentComponent {
  @Input() author?: string;
  @Input() date?: string;
  @Input() content?: string;
}
