import { Routes } from '@angular/router';
import { BlogComponent } from './components/blog/blog.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { AddPostComponent } from './components/add-post/add-post.component';

export const routes: Routes = [
  { path: '', component: BlogComponent },
  { path: 'Gallery', component: GalleryComponent },
  { path: 'AddPost', component: AddPostComponent }
];