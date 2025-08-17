import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss'
})
export class TodoList {
tasks:string[]=[]
newtask:string=''
addtask(){
  if(!this.newtask.trim()){
    this.newtask=''
    return
  }
  this.tasks.push(this.newtask)
  this.newtask=''
}
removetask(index:number){
  this.tasks.splice(index,1)
}

}
