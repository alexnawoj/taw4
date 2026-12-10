import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { DataService } from '../../services/data.service';
import type { Post } from "../../services/data.service";

@Component({
  imports: [FormsModule],
  selector: 'app-add-post',
  styleUrl: './add-post.component.scss',
  templateUrl: './add-post.component.html',
})
export class AddPostComponent {
  image = '';
  title = '';
  text = '';
  post?: Post;


  constructor(public dataService: DataService) {}

  submit() {
    this.post = { image: this.image, title: this.title, text: this.text }
    this.dataService.addPost(this.post);
  }
}
