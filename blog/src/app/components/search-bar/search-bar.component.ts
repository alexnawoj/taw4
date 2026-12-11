import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  standalone: true,
  selector: 'app-search-bar',
  styleUrl: './search-bar.component.scss',
  templateUrl: './search-bar.component.html',
})
export class SearchBarComponent {

  public filterText: string = "";

  @Output() name = new EventEmitter<string>();

  constructor(private router: Router, private route: ActivatedRoute) {}

  sendFilter(): void {
    this.router.navigate['/'], {
      queryParams: { name: this.filterText?.toLowerCase() || null },
      replaceUrl: true
    }
    this.name.emit(this.filterText);
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.filterText = params['name'] ?? '';
      this.sendFilter();
    })
  }
}