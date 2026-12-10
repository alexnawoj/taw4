import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import { BlogItemImageComponent } from '../blog-item-image/blog-item-image.component';

@Component({
  imports: [CommonModule, BlogItemImageComponent],
  selector: 'app-gallery',
  styleUrl: './gallery.component.scss',
  templateUrl: './gallery.component.html',
})
export class GalleryComponent implements OnInit {
  public items: any;

  constructor(private service: DataService) {}

  ngOnInit() {
    this.items = this.service.getAll();
  }

  selectedImage: string | null = null;

  zoomIn(itemImage: string) {
    this.selectedImage = itemImage;
  }

  zoomOut() {
    this.selectedImage = null;
  }
}
