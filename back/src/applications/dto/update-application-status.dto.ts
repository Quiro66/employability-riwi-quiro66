import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum ApplicationStatus {
    PENDING = 'pending',
    ACCEPTED = 'accepted',
    REJECTED = 'rejected',
}

export class UpdateApplicationStatusDto {
    @ApiProperty({ enum: ApplicationStatus, example: 'accepted' })
    @IsEnum(ApplicationStatus)
    @IsNotEmpty()
    status: ApplicationStatus;
}
