import { Component, input, output } from "@angular/core";

@Component({
  imports: [],
  selector: "g-search-input",
  styleUrl: "./g-search-input.component.css",
  templateUrl: "./g-search-input.component.html",
})
export class GSearchInputComponent {
  public placeholder = input<string>("Search...");
  public searchChange = output<string>();

  public onInput(e: Event): void {
    const v = (e.target as HTMLInputElement).value;
    this.searchChange.emit(v);
  }
}
