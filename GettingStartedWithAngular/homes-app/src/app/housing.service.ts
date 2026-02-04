import { Injectable } from '@angular/core';
import { HousingLocation } from './housing-location';

@Injectable({
  providedIn: 'root'
})
export class HousingService {
  url = 'http://localhost:3000/locations';

  constructor() { }

  async getAllHousingLocations(): Promise<HousingLocation[]> {
    const data = await fetch(this.url);
    return await data.json() ?? [];
  }

  async getHousingLocationById(id: number): Promise<HousingLocation | undefined> {
    const data = await fetch(`${this.url}/${id}`);
    return await data.json() ?? {};
  }

  submitApplication(
     firstName: string, 
     lastName: string, 
     email: string, 
     housingLocationId: number) {
    console.log("Submitted application for \"" + 
      firstName + " " + 
      lastName + "\" (" + email + ") to housing location ID " + housingLocationId);
  }

}
