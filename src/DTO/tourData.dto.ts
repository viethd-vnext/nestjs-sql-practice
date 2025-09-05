import { IsBoolean, IsEnum, IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class TourDTO {
    @IsOptional()
    id: number;

    @IsString({ message: 'Tour name must be a string.' })
    @MinLength(10, { message: 'Tour name must be at least 10 characters.' })
    @MaxLength(40, { message: 'Tour name must be at most 40 characters.' })
    name: string;

    @IsOptional()
    @IsString({ message: 'Invalid slug'})
    slug: string;

    @IsNumber()
    duration: number;

    @IsNumber()
    maxGroupSize: number;

    @IsEnum(['easy', 'medium', 'difficult'], {message: "Invalid difficulty type"})
    difficulty: 'easy' | 'medium' | 'difficult';

    @IsOptional()
    @IsNumber()
    @Min(1, { message: '1 star minimum' })
    @Max(5, { message: '5 star minimum' })
    ratingsAverage: number;
    
    @IsOptional()
    @IsNumber()
    ratingQuantity: number;

    @IsNumber()
    price: number;

    @IsOptional()
    @IsNumber()
    priceDiscount: number;

    @IsString({message: "Must be submitted in string form"})
    summary: string;

    @IsOptional()
    @IsString({message: "Must be submitted in string form"})
    description: string;

    @IsOptional()
    createdAt: Date;

    @IsOptional()
    startDates: Date[];

    @IsOptional()
    @IsBoolean({message: "Must be a true/false boolean."})  
    secret: boolean;
}