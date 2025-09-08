import { IsBoolean, IsEmail, IsEnum, IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class UserUpdateDTO {
    @IsOptional()
    id: number;

    @IsOptional()
    @IsString({ message: 'Tour name must be a string.' })
    @MinLength(10, { message: 'Tour name must be at least 10 characters.' })
    @MaxLength(40, { message: 'Tour name must be at most 40 characters.' })
    name: string;

    @IsOptional()
    @IsEmail({}, { message: 'Invalid slug' })
    email: string;

    @IsOptional()
    photo: string;

    @IsOptional()
    @IsEnum(['user', 'guide', 'lead-guide', 'admin'], {message: "Invalid role"})
    role: 'user' | 'guide' | 'lead-guide' | 'admin'

    @IsOptional()
    @IsString()
    @Min(8, { message: 'Minimum 8 characters' })
    @Max(40, { message: 'Maximum 40 characters' })
    password: string;

    @IsOptional()
    @IsString()
    @Min(8, { message: 'Minimum 8 characters' })
    @Max(40, { message: 'Maximum 40 characters' })
    passwordConfirm: string;
   
    @IsOptional()
    passwordChangedAt: Date;
    
    @IsOptional()
    @IsString()
    passwordResetToken: string;
    
    @IsOptional()
    passwordResetExpires: Date;

    @IsOptional()
    @IsBoolean({message: "Must be a true/false boolean."})  
    active: boolean;
}