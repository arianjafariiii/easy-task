import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTaskData } from '../task/taskType.model';
import { Card } from '../../share/card/card';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';
  @Input({required: true}) userId !: string;
  @Output() close = new EventEmitter();
  @Output() submit = new EventEmitter<NewTaskData>();

  private taskService = inject(TaskService);


  onClose() {
    this.close.emit();
  }

  onSubmit(){
    this.taskService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredDate
    }, this.userId);
    this.close.emit();
  }
}
