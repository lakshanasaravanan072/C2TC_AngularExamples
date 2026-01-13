import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from './employee.service';
import { Employee } from './employee.model';


@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Service Demo';
  employees:Employee[]=[];
  searchText: string = '';

  courses: string[] = ['Java','JFS','MERN Stack','MEAN Stack','Python','React','Angular'];

  constructor(private employeeService: EmployeeService){
    this.employees = this.employeeService.getEmp();
  }

  filteredEmployees(){
    return this.employees.filter(emp => emp.name.toLowerCase().includes(this.searchText.toLowerCase()))
  }
}