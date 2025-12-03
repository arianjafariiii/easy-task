import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NewTaskData, TaskType } from './taskType.model';
import { Card } from '../../share/card/card';

import { DatePipe } from '@angular/common';




@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({required: true}) task !: TaskType;
  @Output() complete = new EventEmitter<string>();


  toggleNewTask:boolean = false;
  onTaskComplete() {
    this.complete.emit(this.task.id);
  }


  toggleAddTask() {
    this.toggleNewTask = !this.toggleNewTask;
  }

  
}
