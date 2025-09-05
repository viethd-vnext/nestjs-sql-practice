import { IsBoolean, IsEmail, IsEnum, IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class UserDTO {
    @IsOptional()
    id: number;

    @IsString({ message: 'Tour name must be a string.' })
    @MinLength(10, { message: 'Tour name must be at least 10 characters.' })
    @MaxLength(40, { message: 'Tour name must be at most 40 characters.' })
    name: string;

    @IsEmail({}, { message: 'Invalid slug' })
    email: string;

    @IsOptional()
    photo: string;

    @IsEnum(['user', 'guide', 'lead-guide', 'admin'], {message: "Invalid role"})
    role: 'user' | 'guide' | 'lead-guide' | 'admin'

    @IsOptional()
    @IsNumber()
    @Min(8, { message: 'Minimum 8 characters' })
    @Max(40, { message: 'Maximum 40 characters' })
    password: number;

    @IsNumber()
    @Min(8, { message: 'Minimum 8 characters' })
    @Max(40, { message: 'Maximum 40 characters' })
    passwordConfirm: number;
   
    @IsOptional()
    passwordChangedAt: Date;

    @IsString()
    passwordResetToken: string;
    
    @IsOptional()
    passwordResetExpires: Date;

    @IsOptional()
    @IsBoolean({message: "Must be a true/false boolean."})  
    isActive: boolean;
}