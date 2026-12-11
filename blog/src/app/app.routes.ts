import { Routes } from '@angular/router';
import { BlogComponent } from './components/blog/blog.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { AddPostComponent } from './components/add-post/add-post.component';
import { BlogItemDetailsComponent } from './components/blog-item-details/blog-item-details.component';
import { BlogHomeComponent } from './components/blog-home/blog-home.component';

export const routes: Routes = [
  { path: '', component: BlogHomeComponent },
  { path: 'Gallery', component: GalleryComponent },
  { path: 'AddPost', component: AddPostComponent },
  { path: 'blog/detail/:id', component: BlogItemDetailsComponent }
];