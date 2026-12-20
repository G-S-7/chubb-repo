import { Component, inject } from '@angular/core';
import {ActivatedRoute,RouterLink} from '@angular/router';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { map } from 'rxjs';
import { Course } from '../services/course';
@Component({
  selector: 'app-course-details',
  imports: [
    RouterLink,
    AsyncPipe,
    CurrencyPipe
  ],
  templateUrl: './course-details.html'
})
export class CourseDetails {
  route = inject(ActivatedRoute);
  course$ = this.route.data.pipe(
    map(data => data['course'] as Course)
  );
}