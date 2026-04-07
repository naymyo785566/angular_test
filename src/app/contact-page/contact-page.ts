import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Listing } from '../types';
import { fakeListings } from '../fake-data';


@Component({
  selector: 'app-contact-page',
  imports: [],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.scss',
})
export class ContactPage implements OnInit {
  email = signal('');
  message = signal('');
  listing: Listing[]=[];

  constructor(private route: ActivatedRoute, private router: Router,) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.listing = fakeListings.filter(listing => listing.id === id);
    this.message.set(`Hello, I am interested in the listing "${this.listing[0].name}". Please provide more information about it.`);

    
  }

  sendMessage(): void {
    // Here you would typically send the message to the server or an email service
  
    alert('Your message has been sent!');
    this.router.navigate(['/listings']);
  }

}
