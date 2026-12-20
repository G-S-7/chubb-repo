import { inject } from '@angular/core';
import {
  ResolveFn,
  Router,
  RedirectCommand
} from '@angular/router';

import { map } from 'rxjs';

import { CourseService, Course } from '../services/course';

export const courseDetailsResolver: ResolveFn<Course> = (route) => {

  const courseService = inject(CourseService);
  const router = inject(Router);

  const id = Number(route.paramMap.get('id'));

  return courseService.getCourseById(id).pipe(
    map(course =>
      course ?? new RedirectCommand(router.parseUrl('/courses'))
    )
  );
};