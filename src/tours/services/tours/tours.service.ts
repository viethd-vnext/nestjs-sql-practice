import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TourDTO } from 'src/DTO/tourData.dto';
import { UpdateDTO } from 'src/DTO/updateData.dto';
import { Tour } from 'src/entities/tour.entity';
import { Repository } from 'typeorm';
@Injectable()
export class ToursService {
    constructor(
        @InjectRepository(Tour)
        private readonly tourRepository: Repository<Tour>
    ) {}
    async getAllTours() {
        return await this.tourRepository.find({where: {secret: false}})
    }
    async createTour(tourData: TourDTO) {
        const tourResponse = this.tourRepository.create(tourData)
        return await this.tourRepository.save(tourResponse)
    }
    async getTourById(id: number) {
        return await this.tourRepository.findOne({ where: { id, secret: false } })
    }
    async updateTourById(id: number, updateData: UpdateDTO) {
        return await this.tourRepository.update(id, updateData)
    }
    async deleteTourById(id: number) {
        const tour = await this.getTourById(id)
        if (!tour) return { message: "No tour found by this ID."}
        return await this.tourRepository.remove(tour)
    }
}
