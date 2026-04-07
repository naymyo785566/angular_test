import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Listing } from '../types';
import { fakeListings } from '../fake-data';

@Component({
  selector: 'app-listing-detail-page',
  imports: [RouterLink],
  templateUrl: './listing-detail-page.html',
  styleUrl: './listing-detail-page.scss',
})
export class ListingDetailPage implements OnInit {

  listings: Listing[] = [];

  constructor(private route: ActivatedRoute,) {

   }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.listings = fakeListings.filter(listing => listing.id === id);

  }

}
