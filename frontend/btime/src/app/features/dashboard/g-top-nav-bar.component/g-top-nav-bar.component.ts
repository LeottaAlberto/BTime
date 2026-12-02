import { Component } from "@angular/core";
import { GSearchInputComponent } from "../../shared/g-search-input.component/g-search-input.component";
import { GCategoryFilterGroupComponent } from "../../movies/g-category-filter-group.component/g-category-filter-group.component";

@Component({
  imports: [GSearchInputComponent, GCategoryFilterGroupComponent],
  selector: "g-top-nav-bar",
  styleUrl: "./g-top-nav-bar.component.css",
  templateUrl: "./g-top-nav-bar.component.html",
})
export class GTopNavBarComponent {}
