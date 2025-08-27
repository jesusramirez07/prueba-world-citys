import { Component, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { City } from '../../core/Interfaces/city.interface';
import { MapsModalComponent } from '../components/maps-modal/maps-modal.component';

@Component({
  selector: 'app-maps',
  standalone: true,
  imports: [],
  templateUrl: './maps.component.html',
  styleUrl: './maps.component.scss',
})
export class MapsComponent {
  private dialog = inject(MatDialog);
  apiLoaded = signal(true);
  center = { lat: 20, lng: 0 };
  zoom = 2;
  options: google.maps.MapOptions = {
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
    zoomControl: true,
  };
  openCity(city: City) {
    this.dialog.open(MapsModalComponent, {
      data: { city },
      width: '720px',
      maxWidth: '95vw',
    });
  }
}
