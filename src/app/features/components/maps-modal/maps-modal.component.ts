import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { NgIf, NgFor, AsyncPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { City } from '../../../core/Interfaces/city.interface';
import { WeatherService } from '../../../services/weather.service';
import { CountryService } from '../../../services/country.service';


@Component({
  selector: 'app-maps-modal',
  standalone: true,
  imports: [
    MatDialogModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    NgIf,
    NgFor,
    AsyncPipe
  ],
  templateUrl: './maps-modal.component.html',
  styleUrls: ['./maps-modal.component.scss']
})
export class MapsModalComponent {
  private dialogRef = inject(MatDialogRef<MapsModalComponent>);
  data = inject(MAT_DIALOG_DATA) as { city: City };

  weather$ = inject(WeatherService).getByCoords(
    this.data.city.lat,
    this.data.city.lon,
    this.data.city.id
  );

  country$ = inject(CountryService).getByName(this.data.city.country);

  close() {
    this.dialogRef.close();
  }

  goMapsUrl(lat: number, lon: number) {
    return `https://www.google.com/maps?q=${lat},${lon}`;
  }
}
