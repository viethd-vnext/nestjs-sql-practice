import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { UserDTO } from 'src/DTO/userData.dto';
import { UserUpdateDTO } from 'src/DTO/userUpdateData.dto';
import { UsersGuard } from 'src/users/guards/user.guard';
import { UsersService } from 'src/users/services/users/users.service';

@Controller('v1/api/users')
export class UsersController {
    constructor(private readonly userController: UsersService) {}
    @UseGuards(UsersGuard)
    @Get()
    getAllUsers() {
        console.log("getAllUsers")
        return this.userController.getAllUsers()
    }
    @UseGuards(UsersGuard)
    @UsePipes(new ValidationPipe({
            forbidNonWhitelisted: true,
            transform: true
        }))
    @UseGuards(UsersGuard)
    @Post()
    createUsers(@Body() userData: UserDTO) {
        console.log("createUsers")
        return this.userController.createUsers(userData)
    }
    @UseGuards(UsersGuard) 
    @Get(':id')
    getUser(@Param('id', ParseIntPipe) id: number ) {
        console.log("getUser")
        return this.userController.getUser(id)
    }
    @UseGuards(UsersGuard)
    @UsePipes(new ValidationPipe({
        forbidNonWhitelisted: true,
        transform: true
    }))
    @UseGuards(UsersGuard)
    @Patch(':id')
    updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateData: UserUpdateDTO) {
        console.log("updateUser")
        return this.userController.updateUser(id, updateData)
    }
    @UseGuards(UsersGuard)
    @Delete(':id') 
    deleteUser(@Param('id', ParseIntPipe) id: number) {
        console.log("deleteUser")
        return this.userController.deleteUser(id)
    }
}