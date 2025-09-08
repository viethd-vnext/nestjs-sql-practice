import { Body, Controller, Next, Param, Post, Req, Res, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { UserDTO } from 'src/DTO/userData.dto';
import type { NextFunction, Request, Response } from 'express';
import { AuthService } from 'src/auth/services/auth/auth.service';
import { LoginDataDTO } from 'src/DTO/loginData.dto';
import { AuthGuard } from 'src/auth/guards/auth/auth.guard';

@Controller('v1/api/users')
export class AuthController {
    constructor(private readonly authServices: AuthService) {}
    @UsePipes(new ValidationPipe({
                forbidNonWhitelisted: true,
                transform: true
            }))
    @Post('/register')
    async register(@Body() registerData: UserDTO, @Req() req: Request , @Res() res: Response, @Next() next: NextFunction) {
        console.log("register auth", registerData)
        return await this.authServices.register(registerData, req, res, next)
    }
    @UsePipes(new ValidationPipe({
                forbidNonWhitelisted: true,
                transform: true
            }))
    @Post('/login')
    async login(@Body() loginData: LoginDataDTO, @Req() req: Request, @Res() res: Response, @Next() next: NextFunction) {
        console.log("login auth", loginData)
        return await this.authServices.login(loginData, req, res, next)
    }
    @Post('/account-activation')
    accountActivation() {
        console.log('accountACtivation auth')
    }
    @Post('/logout')
    async logout(@Res() res: Response, @Next() next: NextFunction) {
        console.log('logout auth')
        return await this.authServices.logout(res, next)
    }
    @UseGuards(AuthGuard)
    @Post('/reset-password/:token')
    async resetPassword(@Param('token') token: string, @Req() req: Request, @Res() res: Response, @Next() next: NextFunction) {
        console.log('resetPassword auth')
        return await this.authServices.resetPassword(token, req, res, next)
    }
    @UseGuards(AuthGuard)
    @Post('/forgot-password')
    async forgotPassword(@Req()req: Request, @Res() res: Response, @Next() next: NextFunction) {
        console.log('forgotPassword auth')
        return await this.authServices.forgotPassword(req, res, next)
    }
    @UseGuards(AuthGuard)
    @Post('/update-password')
    async updatePassword(@Req()req: Request, @Res() res: Response, @Next() next: NextFunction) {
        console.log('forgotPassword auth')
        return await this.authServices.updatePassword(req, res, next)
    }
}
