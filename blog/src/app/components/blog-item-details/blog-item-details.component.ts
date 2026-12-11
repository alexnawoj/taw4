import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-blog-item-details',
  styleUrl: './blog-item-details.component.scss',
  templateUrl: './blog-item-details.component.html',
})
export class BlogItemDetailsComponent {
  public image = signal('https://www.pandasecurity.com/en/mediacenter/src/uploads/2013/11/pandasecurity-facebook-photo-privacy.jpg');
  public text = signal('Tytuł');

}
