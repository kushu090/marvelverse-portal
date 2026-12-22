import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-movie-trailer',
  standalone: true,
  templateUrl: './movie-trailer.component.html',
  styleUrl: './movie-trailer.component.css'
})
export class MovieTrailerComponent {

  @Input() movieTitle: string = '';
  @Input() trailerUrl: string = '';

  openTrailer(): void {
    if (!this.trailerUrl) {
      return;
    }

    const url = this.trailerUrl.trim();

    try {
      const parsed = new URL(url);

      // Only allow YouTube links.
      const allowedHosts = [
        'youtube.com',
        'www.youtube.com',
        'm.youtube.com',
        'youtu.be'
      ];

      if (
        parsed.protocol !== 'https:' ||
        !allowedHosts.includes(parsed.hostname)
      ) {
        return;
      }

      window.open(
        parsed.href,
        '_blank',
        'noopener,noreferrer'
      );

    } catch {
      console.error('Invalid trailer URL');
    }
  }
}