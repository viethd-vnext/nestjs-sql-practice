import { IsEmail, IsString, Max, Min,  } from "class-validator";

export class LoginDataDTO {
    @IsEmail({}, { message: 'Invalid slug' })
    email: string;

    @IsString()
    @Min(8, { message: 'Minimum 8 characters' })
    @Max(40, { message: 'Maximum 40 characters' })
    password: string;
}