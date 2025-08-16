import { Component, Input } from '@angular/core';
import { Tag } from '../shared/model/Tag';
import { FoodService } from '../services/food/food.service';

@Component({
  selector: 'app-tags',
  standalone: false,
  templateUrl: './tags.component.html',
  styleUrl: './tags.component.css',
})
export class TagsComponent {
  @Input()
  foodPagetags?: string[];

  @Input()
  justifyContent: string = 'center';

  tags: Tag[] = [];

  constructor(private fs: FoodService) {}

  ngOnInit(): void {
    if (!this.foodPagetags) this.tags = this.fs.getAllTag();
  }
}
