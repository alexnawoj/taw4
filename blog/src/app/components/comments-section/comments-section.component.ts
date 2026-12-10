import { Component, OnInit, Input } from '@angular/core';
import { CommentComponent } from '../comment/comment.component';
import { CommentService } from '../../services/comments-service.service';
import { DataService } from '../../services/data.service';
import { CommonModule } from "@angular/common";

@Component({
  imports: [CommentComponent, CommonModule],
  standalone: true,
  selector: 'app-comments-section',
  styleUrl: './comments-section.component.scss',
  templateUrl: './comments-section.component.html',
})

export class CommentsSectionComponent implements OnInit{
  @Input() postId!: string;
  public comments: any;
  public posts: any;

  constructor(private commentService: CommentService, private dataService: DataService) {}

  ngOnInit() {
    this.comments = this.commentService.getAll();
    this.posts = this.dataService.getAll();
  }
}
