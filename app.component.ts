import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
  standalone: true,  
})
export class AppComponent {
  constructor(private http: HttpClient) {}

ngOnInit() {
  this.http.get('http://127.0.0.1:8000/students')
    .subscribe(data => {
      console.log(data);
    });
}
}
