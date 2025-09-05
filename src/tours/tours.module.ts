import { Module } from '@nestjs/common';
import { ToursController } from './controllers/tours/tours.controller';
import { ToursService } from './services/tours/tours.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tour } from 'src/entities/tour.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tour])],
  controllers: [ToursController],
  providers: [ToursService]
})
export class ToursModule {

}
