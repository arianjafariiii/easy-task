import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import { NewTaskData } from './task/taskType.model';
import { TaskService } from './task.service';

@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({required: true}) name !: string;
  @Input({required: true}) userId !: string;
  toggleNewTask:boolean = false;

  constructor(private taskService: TaskService) {
    
  }


  

  get userTasks() {
    return this.taskService.getUserTasks(this.userId);
  }

  onCompleteTask(taskId: string){
    // this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  startNewTask() {
    this.toggleNewTask = true;
  }

  onNewTaskClose(){
    this.toggleNewTask = false;
  }

  
}
