import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { PromoDialogComponent } from '../promo-dialog/promo-dialog.component';
import { RouterModule } from '@angular/router';
import { APP_CONFIG } from '../../configs/constants';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FooterComponent,
    HeaderComponent,
    PromoDialogComponent,
    RouterModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('heroVideo') heroVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('privateHireCardVideo') privateHireCardVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('speakeasyVideo') speakeasyVideo!: ElementRef<HTMLVideoElement>;
  @ViewChildren('carouselVideo') carouselVideos!: QueryList<ElementRef<HTMLVideoElement>>;
  mobileVideoUrl =
    APP_CONFIG.homeMobileVideoUrl || 'assets/Home/hero-mix-mobile.mp4';
  desktopVideoUrl =
    APP_CONFIG.homeDesktopVideoUrl || 'assets/Home/hero-mix-desktop.mp4';
  // Carousel data. `video` is optional — a slide without one shows only its
  // image. The card's bullet list is rendered from this same array.
  activeSlide = 0;
  slides: { name: string; img: string; video?: string }[] = [
    {
      name: 'Amritsari Fish Fry',
      img: 'assets/Home/amritsari-fish-fry.jpg',
    },
    {
      name: 'Guntoor Fried Chicken',
      img: 'assets/Home/guntoor-fried-chicken.jpg',
    },
    {
      name: 'Kulfi Katife',
      img: 'assets/Home/kulfi-katife.jpg',
    },
    {
      name: 'Prawns Koliwada',
      img: 'assets/Home/prawns-koliwada.jpg',
    },
    // {
    //   name: 'Rabdi Tres Leches',
    //   img: 'https://pahlihillbandrabhai.com/assets/rabdi-tres-leches-C4y--0-_.jpg',
    //   video:
    //     'https://pahlihillbandrabhai.com/__l5e/assets-v1/e0c19eb9-dc0d-4faf-b397-eaffd2b3b5fb/rabdi-tres-leches.mp4',
    // },
    // {
    //   name: 'Beetroot Seekh Kakori',
    //   img: 'https://pahlihillbandrabhai.com/__l5e/assets-v1/ae03ab70-abfc-466e-b68e-4ce9d4ad79d1/beetroot-seekh.png',
    //   video:
    //     'https://pahlihillbandrabhai.com/__l5e/assets-v1/7a38b1be-bd63-4656-8c2e-20865d482192/beetroot-kakori-seekh.mp4',
    // },
    // {
    //   name: 'Pahli Hill Coastal Harvest Salad',
    //   img: 'https://pahlihillbandrabhai.com/__l5e/assets-v1/9f344979-d9d5-41ec-bcff-9ae3cc21a377/coastal-harvest-broccoli-v2-pad.png',
    //   video:
    //     'https://pahlihillbandrabhai.com/__l5e/assets-v1/76056090-8595-42db-92f7-452350bd2914/coastal-harvest-broccoli.mp4',
    // },
  ];
  private carouselInterval: any;

  ngOnInit() {
    this.startCarousel();
  }

  ngAfterViewInit() {
    const videos = [
      this.heroVideo?.nativeElement,
      this.privateHireCardVideo?.nativeElement,
      this.speakeasyVideo?.nativeElement,
    ].filter((v): v is HTMLVideoElement => Boolean(v));

    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video = entry.target as HTMLVideoElement;
            if (entry.isIntersecting) {
              video.muted = true;
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.15 }
      );
      videos.forEach((video) => {
        video.muted = true;
        observer.observe(video);
      });
    } else {
      videos.forEach((video) => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }

  ngOnDestroy() {
    this.stopCarousel();
  }

  startCarousel() {
    setTimeout(() => this.updateCarouselPlayback(), 100);

    this.carouselInterval = setInterval(() => {
      this.activeSlide = (this.activeSlide + 1) % this.slides.length;
      this.updateCarouselPlayback();
    }, 5000);
  }

  updateCarouselPlayback() {
    if (!this.carouselVideos) return;
    // Match on data-slide, not list position: slides without a video render
    // no <video>, so the QueryList index can differ from the slide index.
    this.carouselVideos.forEach((vidRef) => {
      const video = vidRef.nativeElement;
      if (Number(video.dataset['slide']) === this.activeSlide) {
        video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }

  stopCarousel() {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }
  }
}
