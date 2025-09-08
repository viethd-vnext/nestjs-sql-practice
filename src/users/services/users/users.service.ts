import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserUpdateDTO } from 'src/DTO/userUpdateData.dto';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) 
        private readonly userRepository: Repository<User>) {}

    async getAllUsers() {
        return await this.userRepository.find({where: {active: true}})
    }
    
    async createUsers(userData) {
        const user = this.userRepository.create(userData)
        return await this.userRepository.save(user)
    }
    async getUser(id: number) {
        return await this.userRepository.findOne({where: {id, active: true}})
    }
    
    async updateUser(id: number, updateData: UserUpdateDTO) {
        return await this.userRepository.update(id, updateData)
    }
    async deleteUser(id:number) {
        const tour = await this.getUser(id)
        if (!tour) return {message: "No user found."}
        return await this.userRepository.remove(tour)
    }
}
