import { Component, effect, inject } from "@angular/core";
import { HousingService } from "../housing.service";
import { HousingLocationInfo } from "../housinglocation";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-details",
  imports: [],
  template: `
    <!-- <p>details works! {{ housingLocation?.id }}</p> -->
    <!-- <section class="results">
      <ol>
        <li>Name: {{ housingLocation?.name }}</li>
        <li>City: {{ housingLocation?.city }}</li>
        <li>State: {{ housingLocation?.state }}</li>
        <li>Photo: {{ housingLocation?.photo }}</li>
        <li>Available Units: {{ housingLocation?.availableUnits }}</li>
        <li>Wifi: {{ housingLocation?.wifi }}</li>
        <li>Laundry: {{ housingLocation?.laundry }}</li>
      </ol>
    </section> -->
    <article>
      <img
        class="listing-photo"
        [src]="housingLocation?.photo"
        alt="Exterior photo of {{ housingLocation?.name }}"
        crossorigin
      />
      <section class="listing-description">
        <h2 class="listing-heading">{{ housingLocation?.name }}</h2>
        <p class="listing-location">{{ housingLocation?.city }}, {{ housingLocation?.state }}</p>
      </section>
      <section class="listing-features">
        <h2 class="section-heading">About this housing location</h2>
        <ul>
          <li>Units available: {{ housingLocation?.availableUnits }}</li>
          <li>Does this location have wifi: {{ housingLocation?.wifi }}</li>
          <li>Does this location have laundry: {{ housingLocation?.laundry }}</li>
        </ul>
      </section>
    </article>
  `,
  styles: ``,
  styleUrls: ["./details.css"]
})
export class Details {
  housingLocation: HousingLocationInfo | undefined;
  housingService = inject(HousingService);
  housingLocationId: number = -1;
  route = inject(ActivatedRoute);

  constructor() {
    const housingLocationId = Number(this.route.snapshot.params["id"]);
    this.housingLocation = this.housingService.getHousingLocationById(housingLocationId);
    effect(() => {
      console.log("housingLocation:", this.housingLocation);
      console.log("housingLocation:", this.housingLocationId);
    });
  }
}
