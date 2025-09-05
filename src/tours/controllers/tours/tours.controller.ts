import { Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { TourDTO } from 'src/DTO/tourData.dto';
import { UpdateDTO } from 'src/DTO/updateData.dto';
import { ToursService } from 'src/tours/services/tours/tours.service';

@Controller('v1/api/tours')
export class ToursController {
    constructor(private readonly tourServices: ToursService) {
    }

    @Get()
    getAllTours() {
        console.log("getAllTours")
        return this.tourServices.getAllTours()
    }
    @Post()
    @UsePipes(new ValidationPipe({
        forbidNonWhitelisted: true,
        transform: true
    }))
    createTour(@Body() tourData: TourDTO) {
        return this.tourServices.createTour(tourData);
    }
    @Get(':id')
    getTourById(@Param('id', ParseIntPipe) id: number) {
        console.log([id, "getTourById"])
        return this.tourServices.getTourById(id)
    }
    @Patch(':id')
    updateTourById(@Param('id', ParseIntPipe) id: number, @Body() bodyData: UpdateDTO) {
        console.log([id, bodyData, "updateTourById"])
        return this.tourServices.updateTourById(id, bodyData)
    }
    @Delete(':id')
    deleteTourById(@Param('id', ParseIntPipe) id: number) {
        console.log([id, "updateTourById"])
        return this.tourServices.deleteTourById(id)
    }
}
