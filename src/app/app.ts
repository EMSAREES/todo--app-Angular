import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-root', // etiqueta usada en index.html
  standalone: true, // indica que es componente independiente
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  // protected readonly title = signal('todo-app');

  // Variable que almacena el texto del imput
  newTask: string = '';

  // Arragle tipado de tareas
  tasks: {title: string, completed: boolean}[] = [];

  //Metodo para agregar una nueva tarea
  addTask() {
    //eventio para agregar tarea
    if(this.newTask.trim() !== '') {

      // Agrega la nueva tarea al arreglo
      this.tasks.push({title: this.newTask, completed: false});

      // Limpia el input
      this.newTask = '';
    }
  }

  // Eliminar tarea por indice
  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  // Cambia estado de completado
  toggleTask(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
  }

}
