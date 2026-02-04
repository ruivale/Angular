import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HousingLocationComponent } from '../housing-location/housing-location.component';
import { HousingLocation } from '../housing-location';
import { HousingService } from '../housing.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HousingLocationComponent],
  template: `
    <section>
      <form>
        <input type="text" placeholder="Filter by city" #filter>
        <button 
          class="primary" 
          type="button" 
          (click)="filterResults(filter.value)">Search</button>
      </form>
    </section>
    <section class="results">
      <app-housing-location 
        *ngFor="let housingLocation of filteredLocationList" 
        [housingLocation]="housingLocation">
      </app-housing-location>
    </section>
  `,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  housingLocationList: HousingLocation[] = [];
  housingService: HousingService = inject(HousingService);
  filteredLocationList: HousingLocation[] = [];

  /// <summary>
  /// Initializes the component by fetching all housing locations from the service.
  /// The fetched locations are stored in both the full list and the filtered list.
  /// This allows for easy filtering without losing the original data.
  /// </summary>
  constructor() {
    this.housingService.getAllHousingLocations().then(housingLocationList => {
      this.housingLocationList = housingLocationList;
      this.filteredLocationList = housingLocationList;
    });
  }

  /// <summary>
  /// Filters the housing locations based on the city name.
  /// If the input text is empty, it resets the filtered list to show all locations.
  /// </summary>
  /// <param name="text">The city name to filter by.</param>
  filterResults(text: string): void {
    if(!text) {
      this.filteredLocationList = this.housingLocationList;
    }

    this.filteredLocationList = this.housingLocationList.filter(
      housingLocation => housingLocation.city.toLowerCase().includes(text.toLowerCase())
    );
  }
}
