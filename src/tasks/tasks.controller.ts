import { Controller, Get, NotFoundException } from '@nestjs/common';

@Controller("tasks")
export class TasksController {
  @Get()
  findAll() {
    return [{ id: 1, title: "Apprendre NestJS" }];
  }

  @Get("error")
  throwError() {
    throw new NotFoundException("Ressource introuvable");
  }
}
