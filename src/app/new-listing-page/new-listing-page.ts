import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ListingDataForm } from "../listing-data-form/listing-data-form";
import { Listing } from '../types';

@Component({
  selector: 'app-new-listing-page',
  imports: [ListingDataForm],
  templateUrl: './new-listing-page.html',
  styleUrl: './new-listing-page.scss',
})
export class NewListingPage implements OnInit {


  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(list: Listing): void {
    alert('Your listing has been created!');
    this.router.navigate(['/my-listings']);
  }

}
