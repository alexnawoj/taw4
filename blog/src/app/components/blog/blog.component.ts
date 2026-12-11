import { Component, Input, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { BlogItemComponent } from '../blog-item/blog-item.component';
import { AsyncPipe, CommonModule } from '@angular/common';
import {Observable} from "rxjs";
import { FilterTextPipe } from '../../pipes/filter-text-pipe';


@Component({
  imports: [BlogItemComponent, CommonModule, AsyncPipe, FilterTextPipe],
  standalone: true,
  selector: 'app-blog',
  styleUrl: './blog.component.scss',
  templateUrl: './blog.component.html',
})
export class BlogComponent implements OnInit {
  public items$!: Observable<any>;
  @Input() filterText: string = '';

  constructor(private service: DataService) {}

  ngOnInit() {
    this.items$ = this.service.getAll();
  }
}