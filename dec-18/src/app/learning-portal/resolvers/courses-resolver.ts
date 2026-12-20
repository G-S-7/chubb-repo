import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { CourseService, Course } from '../services/course';

export const coursesResolver: ResolveFn<Course[]> = () => {

  const courseService = inject(CourseService);

  return courseService.getCourses();

};