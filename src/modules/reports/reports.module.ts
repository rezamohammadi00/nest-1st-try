import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller.js';
import { CoffeesModule } from '../coffees/coffees.module.js';

@Module({
  imports: [CoffeesModule],
  controllers: [ReportsController],
})
export class ReportsModule {}
