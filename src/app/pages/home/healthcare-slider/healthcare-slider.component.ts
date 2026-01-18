import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
declare const window: any;

@Component({
  selector: 'app-healthcare-slider',
  imports: [CommonModule,RouterModule ],
  templateUrl: './healthcare-slider.component.html',
  styleUrl: './healthcare-slider.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HealthcareSliderComponent {
  slides = [
    {
      title: 'tez.health',
      subtitle: 'Skilled nurse. Expert care @Home in minutes.',
      image: '/images/banner-1.png',
      button: 'Book Now',
      link: '/products/6b711fa7-4d4c-4ada-a0d9-8733c815eaf3'
    },
    {
      title: 'Home Care',
      subtitle: 'Lab test @ Home, Fast and Hassle-free.',
      image: '/images/banner-2.png',
      button: 'Book Now',
      link: '/products/1e9c9e7b-7c4f-4d82-8041-fe6b1c34db64'
    },
    {
      title: 'IV Infusion',
      subtitle: 'Skip the inconvenience, get IV infusion at home .',
      image: '/images/banner-3.png',
      button: 'Book Now',
      link: '/product-details/6f5c2ee7-c6f8-41f9-83eb-1d197ee0a3f9/6b711fa7-4d4c-4ada-a0d9-8733c815eaf3'
    }
  ];


  ngAfterViewInit() {
    setTimeout(() => {
      if (window.HSCarousel) {
        window.HSCarousel.autoInit();
      }
    });
  }
}
