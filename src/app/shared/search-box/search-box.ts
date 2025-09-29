import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-box',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './search-box.html',
  styleUrl: './search-box.css'
})
export class SearchBox {
  searchControl = new FormControl('');  //Reactive form control to capture the search input text

  @Input() placeholder = 'Search...'; //allows parent to pass a custom placeholder text (default = "Search...")

  @Output() search = new EventEmitter<string>(); //emits the current search value when the user clicks the search button
  
  @Output() reset = new EventEmitter<void>(); //notifies parent when reset is clicked 
 
  //function to takes the value from the `searchControl` and emits it to the parent
  onSearchClick() {
    this.search.emit(this.searchControl.value || '');
  }
 //function that notify parent of reset and clear the search bar
  onResetClick() {
    this.searchControl.setValue('');
    this.reset.emit();
  }
}
