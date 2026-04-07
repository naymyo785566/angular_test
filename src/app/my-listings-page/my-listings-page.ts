import { Component, OnInit } from '@angular/core';
import {  fakeMyListings } from '../fake-data';
import { Listing } from '../types';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-my-listings-page',
  imports: [RouterLink],
  templateUrl: './my-listings-page.html',
  styleUrl: './my-listings-page.scss',
})
export class MyListingsPage implements OnInit {
  listings: Listing[] = [];
 
  constructor() { }

  ngOnInit(): void {
    this.listings = fakeMyListings;
  }

  onDeleteClicked(listingId: string): void {
    alert(`Deleting your listing with id ${listingId}`);
  }
}
