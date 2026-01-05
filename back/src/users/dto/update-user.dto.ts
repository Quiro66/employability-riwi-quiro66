import { IsEmail, IsString, IsOptional, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
    @ApiProperty({ example: 'user@example.com', required: false })
    @IsEmail()
    @IsOptional()
    email?: string;

    @ApiProperty({ example: 'New Name', required: false })
    @IsString()
    @IsOptional()
    fullName?: string;

    @ApiProperty({ example: 'NewPassword123', required: false })
    @IsString()
    @MinLength(8)
    @IsOptional()
    password?: string;

    @ApiProperty({ example: 'coder', required: false })
    @IsString()
    @IsOptional()
    roleName?: string;
}
