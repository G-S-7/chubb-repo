import { Component, inject } from '@angular/core';
import {  ActivatedRoute,  RouterLink} from '@angular/router';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { combineLatest, map } from 'rxjs';
import { Course } from '../services/course';

@Component({
  selector: 'app-course-list',
  imports: [    RouterLink,    AsyncPipe,    CurrencyPipe  ],
  templateUrl: './course-list.html'
})
export class CourseList {
  route = inject(ActivatedRoute);
  categories = [    'All',    'Development',    'Cloud',    'Database'  ];
  courses$ = this.route.data.pipe(    
    map(data => data['courses'] as Course[])  
  );
  selectedCategory$ = this.route.queryParamMap.pipe(
    map(params => {
      const category = params.get('category') || 'All';
      return this.categories.includes(category)? category : 'All';
    })
  );

  filteredCourses$ = combineLatest([
    this.courses$,
    this.selectedCategory$
  ]).pipe(
    map(([courses, category]) => {
      if (category === 'All') {
        return courses;
      }
      return courses.filter(
        course => course.category === category
      );
    })
  );
}