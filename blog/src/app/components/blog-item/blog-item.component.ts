import { Component, Input } from '@angular/core';
import { BlogItemImageComponent } from '../blog-item-image/blog-item-image.component';
import { BlogItemTextComponent } from '../blog-item-text/blog-item-text.component';
import { CommentsSectionComponent } from '../comments-section/comments-section.component';
import { AddCommentComponent } from '../add-comment/add-comment.component'

@Component({
  imports: [BlogItemImageComponent, BlogItemTextComponent, CommentsSectionComponent, AddCommentComponent],
  standalone: true,
  selector: 'app-blog-item',
  styleUrl: './blog-item.component.scss',
  templateUrl: './blog-item.component.html',
})
export class BlogItemComponent {
  @Input() image?: string;
  @Input() text?: string;
  @Input() postId!: string;
}
