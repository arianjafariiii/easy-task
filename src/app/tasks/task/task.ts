import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TaskType } from './taskType.model';





@Component({
  selector: 'app-task',
  imports: [],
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
