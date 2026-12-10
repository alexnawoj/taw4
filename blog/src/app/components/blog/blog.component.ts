import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { BlogItemComponent } from '../blog-item/blog-item.component';
import { CommonModule } from '@angular/common';

@Component({
  imports: [BlogItemComponent, CommonModule],
  selector: 'app-blog',
  styleUrl: './blog.component.scss',
  templateUrl: './blog.component.html',
})
export class BlogComponent implements OnInit {
  public items: any;

  constructor(private service: DataService) {}

  ngOnInit() {
    this.items = this.service.getAll();
  }
}