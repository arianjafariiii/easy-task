import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';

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


  tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary: 'Learn all the basic and advance features of Angular & how to apply them.',
      dueDate: '2025-12-31'
    },
    {
      id: 't2',
      userId: 'u1',
      title: 'Build a To-Do App',
      summary: 'Create a complete Angular CRUD application using services and components.',
      dueDate: '2025-11-15'
    },
    {
      id: 't3',
      userId: 'u1',
      title: 'Learn RxJS Basics',
      summary: 'Practice map, filter, mergeMap, switchMap, and error handling operators.',
      dueDate: '2025-10-20'
    },

    // USER u2
    {
      id: 't4',
      userId: 'u2',
      title: 'Practice Node.js',
      summary: 'Build a small REST API using Express and connect it to a database.',
      dueDate: '2025-08-18'
    },
    {
      id: 't5',
      userId: 'u2',
      title: 'Deploy a Web App',
      summary: 'Learn how to deploy apps on Vercel, Firebase, or AWS.',
      dueDate: '2025-09-05'
    },

    // USER u3
    {
      id: 't6',
      userId: 'u3',
      title: 'Design UI Components',
      summary: 'Use Figma to design a modern UI layout for a dashboard.',
      dueDate: '2025-07-12'
    },
  ]

  get userTasks() {
    return this.tasks.filter((task) => task.userId === this.userId);
  }

  onCompleteTask(taskId: string){
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  startNewTask() {
    this.toggleNewTask = true;
  }
}
