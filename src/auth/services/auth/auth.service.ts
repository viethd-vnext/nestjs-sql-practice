import { Injectable, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NextFunction, Request, Response } from 'express';
import { User } from 'src/entities/user.entity';
import { MoreThan, Repository } from 'typeorm';
import jwt from 'jsonwebtoken'
import { ConfigService } from '@nestjs/config';
import { LoginDataDTO } from 'src/DTO/loginData.dto';
import * as bcrypt from 'bcryptjs';
import { UserDTO } from 'src/DTO/userData.dto';
import { MailService } from '../mail/mail.service';
import * as crypto from 'crypto';
@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) 
        private readonly userRepository: Repository<User>,
        private readonly configService: ConfigService,
    private readonly mailService: MailService) {}
    async register(registerData: UserDTO, req: Request, res: Response, next: NextFunction) {
        const userExists = await this.userRepository.findOne({ where: { email: registerData.email } });
        if (userExists) {
            return res.json("User already exists.")
        }
        if (!registerData.name || !registerData.email || !registerData.password || !registerData.passwordConfirm) {
            return  res.json("Missing required fields")
        }
        if (registerData.password !== registerData.passwordConfirm) {
            return  res.json("Password does not match.")
        }
        const user = this.userRepository.create({
            ...registerData,
            password: registerData.password ?? undefined,
            passwordConfirm: registerData.passwordConfirm ?? undefined
        });
        await this.userRepository.save(user); // <-- Save to DB
        const token = await this.createSendToken(user, req, res);
        return res.status(201).json({ message: token });
    }
    static async accountActivation() {
        return {
            message: 'Account activated successfully.'
        }
    }
    static async registerMessage() {
        return {
            message: 'User registered successfully'
        }
    }
    async login(loginData: LoginDataDTO, req: Request, res: Response, next: NextFunction) {
        const { email, password } = loginData;
        if (!email || !password) {
            return res.status(400).json({ message: "Provide email and password" });
        }
        const user = await this.userRepository.findOne({
            where: { email },
            select: ['id', 'email', 'password']
        });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: "Incorrect email or password" });
        }
        const tokenData = await this.createSendToken(user, req, res);
        return res.status(200).json(tokenData);
    }
    async logout(res: Response, next: NextFunction) {
        res.cookie('jwt', 'loggedout', {
            expires: new Date(Date.now() + 10*1000),
            httpOnly: true
        })
        return res.status(200).json({message: "Success"})
    }
    async forgotPassword(req: Request, res: Response, next: NextFunction) {
        const user = await this.userRepository.findOne({where: {email: req.body.email}})
        if (!user) {
            res.status(404).json({message: "There is no user with this email address"})
        }
        const resetToken = user?.createPasswordResetToken()
        if (user) {
            await this.userRepository.save(user);
        }
        try {
            const resetURL = `${req.protocol}://${req.get('host')}/api/v1/users/reset-password/${resetToken}`;
            await this.mailService.send(user, resetURL, 'passwordReset', 'Deez')
            return res.status(200).json({message: 'Password reset email sent successfully'})
        }
        catch (error) {
            console.log(error)
            if (user) {
                user.passwordResetExpires = null
                user.passwordResetExpires = null
                await this.userRepository.save(user)
            }
            return res.status(500).json(error)
        }
    }
    async resetPassword(token: string, req: Request, res: Response, next: NextFunction) {
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
        const user = await this.userRepository.findOne({
            where: {
                passwordResetToken: hashedToken,
                passwordResetExpires: MoreThan(new Date())
            }
        })
        if (!user) {
            return res.status(400).json({message: "Token is invalid"})
        }
        user.password = req.body.password
        user.passwordConfirm = req.body.passwordConfirm
        user.passwordResetToken = ''
        user.passwordResetExpires = null
        await this.userRepository.save(user)
        const sendToken = await this.createSendToken(user, req, res)
        return res.status(200).json(sendToken)
    }
    async updatePassword(req: Request, res: Response, next: NextFunction) {
        const user = await this.userRepository.findOne({where: {id: req.body.id}, select: ['password']})
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (!(await bcrypt.compare(req.body.password, user.password))) {
            return res.status(401).json({ message: "Incorrect password" });
        }
        user.password = req.body.password
        user.passwordConfirm = req.body.passwordConfirm
        await this.userRepository.save(user)
        const token = this.createSendToken(user, req, res)
        return res.status(200).json(token)
    }
    async signToken(id: number) {
        return jwt.sign({id}, this.configService.get('JWT_SECRET'), {
            expiresIn: this.configService.get('JWT_EXPIRES_IN')
        })
    }
    async createSendToken(user, req: Request, res: Response) {
        const token = await this.signToken(user.id)
        res.cookie('jwt', token, {
            httpOnly: true,
            expires: new Date(Date.now() + this.configService.get('JWT_COOKIE_EXPIRES_IN')*24*60*60*1000),
            secure: req.secure || req.headers['x-forwarded-proto'] === 'https'
        })
        user.password = undefined;
        return {
            token, user
        }
    }
}
