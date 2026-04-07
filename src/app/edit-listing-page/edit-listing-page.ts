import { Component, OnInit } from '@angular/core';
import { ListingDataForm } from '../listing-data-form/listing-data-form';
import { ActivatedRoute, Router } from '@angular/router';
import { Listing } from '../types';
import { fakeMyListings } from '../fake-data';

@Component({
  selector: 'app-edit-listing-page',
  imports: [ListingDataForm],
  templateUrl: './edit-listing-page.html',
  styleUrl: './edit-listing-page.scss',
})
export class EditListingPage implements OnInit {
  listing?: Listing;

  constructor(private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.listing = fakeMyListings.find((l) => l.id === id);
  }

  onSubmit(updatedListing: Listing): void {
    alert('Your listing has been updated!');
    console.log(updatedListing);
    this.router.navigate(['/my-listings']);
  }
}
