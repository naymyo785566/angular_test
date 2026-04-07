import {
  Component,
  EventEmitter,
  Input,
  
  OnInit,
  Output,

  signal,
} from '@angular/core';
import { Router } from '@angular/router';


import { Listing } from '../types';

@Component({
  selector: 'app-listing-data-form',
  imports: [],
  templateUrl: './listing-data-form.html',
  styleUrl: './listing-data-form.scss',
})
export class ListingDataForm implements OnInit {
  @Input() buttonText!: string;
  @Input() currentName!: string;
  @Input() currentDescription!: string;
  @Input() currentPrice!: number;
  @Input() listingId!: string;

  name = signal('');
  description = signal('');
  price = signal(0);

  @Output() onSubmit = new EventEmitter<Listing>();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.name.set(this.currentName || '');
    this.description.set(this.currentDescription || '');
    this.price.set(this.currentPrice || 0);
  }

  onClickButton(): void {
    this.onSubmit.emit({
      id: this.listingId ,
      name: this.name(),
      description: this.description(),
      price: this.price(),
    });
  }
}
