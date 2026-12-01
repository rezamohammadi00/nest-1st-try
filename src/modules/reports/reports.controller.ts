import { Controller, Get } from '@nestjs/common';
import { CoffeesService } from '../coffees/coffees.service.js';

@Controller('reports')
export class ReportsController {
  constructor(private coffeesService: CoffeesService) {}

  @Get()
  getRevenue() {
    return this.coffeesService.revenue();
  }
}
