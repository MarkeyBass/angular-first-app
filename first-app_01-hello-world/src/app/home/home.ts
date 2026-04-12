import { Component } from "@angular/core";

@Component({
  selector: "app-home",
  imports: [],
  template: `
    <section>
      <form>
        <div class="form-container">
          <input type="text" placeholder="Filter by city" />
          <button class="primary" type="button">Search</button>
        </div>
      </form>
    </section>
  `,
  styleUrls: ["./home.css"],
})
export class Home {}
