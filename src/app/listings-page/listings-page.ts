import { Component, OnInit } from '@angular/core';
import { Listing } from '../types';
import { fakeListings } from '../fake-data';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-listings-page',
  imports: [RouterLink],
  templateUrl: './listings-page.html',
  styleUrl: './listings-page.scss',
})
export class ListingsPage implements OnInit {
  listings: Listing[] = [];

  constructor() { }

  ngOnInit(): void {
    this.listings = fakeListings;
    
  }

}
