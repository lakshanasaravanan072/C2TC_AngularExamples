import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Course {
  id: number;
  name: string;
  description: string;
  duration: string;
  enrolled: boolean;
}

interface Student {
  name: string;
  location: string;
  enrolledCourses: string[];
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'St Joseph College Portal';

  // College Information
  public collegeName: string = 'St Joseph College';
  public collegeTagline: string = 'Excellence in Education';
  public imgUrl: string = 'Flower.jpg';

  // User Interaction
  public message: string = '';
  public location: string = 'Kancheepuram';
  public studentName: string = '';

  // UI State
  public showWelcome: boolean = false;
  public showCourseDetails: boolean = false;
  public darkMode: boolean = false;

  // Enhanced Course Data
  public courses: Course[] = [
    {
      id: 1,
      name: 'Angular',
      description: 'Modern web framework for building dynamic applications',
      duration: '8 weeks',
      enrolled: false,
    },
    {
      id: 2,
      name: 'React',
      description: 'JavaScript library for building user interfaces',
      duration: '6 weeks',
      enrolled: false,
    },
    {
      id: 3,
      name: 'Vue',
      description: 'Progressive JavaScript framework',
      duration: '6 weeks',
      enrolled: false,
    },
    {
      id: 4,
      name: 'NodeJS',
      description: 'JavaScript runtime for server-side development',
      duration: '10 weeks',
      enrolled: false,
    },
    {
      id: 5,
      name: 'TypeScript',
      description: 'Typed superset of JavaScript',
      duration: '4 weeks',
      enrolled: false,
    },
  ];

  // Statistics
  public visitCount: number = 0;
  public currentDate: Date = new Date();

  ngOnInit(): void {
    this.visitCount++;
    this.updateDateTime();
    setInterval(() => this.updateDateTime(), 1000);
  }

  updateDateTime(): void {
    this.currentDate = new Date();
  }

  showMessage(): void {
    if (this.studentName.trim()) {
      this.message = `Welcome to ${this.collegeName}, ${this.studentName}!`;
    } else {
      this.message = 'Please enter your name first';
    }
  }

  toggleWelcome(): void {
    this.showWelcome = !this.showWelcome;
  }

  toggleCourseDetails(): void {
    this.showCourseDetails = !this.showCourseDetails;
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;
  }

  enrollCourse(course: Course): void {
    course.enrolled = !course.enrolled;
    const action = course.enrolled ? 'enrolled in' : 'unenrolled from';
    this.message = `You have ${action} ${course.name}`;
  }

  getEnrolledCourses(): Course[] {
    return this.courses.filter((c) => c.enrolled);
  }

  getEnrollmentCount(): number {
    return this.getEnrolledCourses().length;
  }

  clearEnrollments(): void {
    this.courses.forEach((c) => (c.enrolled = false));
    this.message = 'All enrollments cleared';
  }

  resetForm(): void {
    this.studentName = '';
    this.location = 'Kancheepuram';
    this.message = '';
    this.showWelcome = false;
  }

  getCoursesByStatus(enrolled: boolean): Course[] {
    return this.courses.filter((c) => c.enrolled === enrolled);
  }
}
