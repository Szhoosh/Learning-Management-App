

import React from 'react';

export type UserRole = 'instructor' | 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}



export interface Lesson {
  id: number;
  title: string;
  description?: string;
  duration?: number;
  pdfUrl: string; // optional → fixes your pdfUrl undefined error
}


export interface Course {
  id: number;
  title: string;
  description: string;
  details: string;
  thumbnailURL: string;

  instructor?: User;     // optional because backend may not load relations
  students?: User[];
  lessons?: Lesson[];
}

export interface CreateCourseDto {
  title: string;
  description: string;
  details: string;
  thumbnailURL: string;
  instructorId: string;
}


export interface UpdateCourseDto {
  title?: string;
  description?: string;
  details?: string;
  thumbnailURL?: string;
}

export interface UpdateProfileDto {
  name?: string;
  password?: string;
}
