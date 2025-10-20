import {
    IsString,
    IsOptional,
    IsEmail,
    IsUrl,
    ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class SocialLinksDto {
    @IsOptional()
    @IsUrl({}, { message: 'GitHub must be a valid URL' })
    github?: string;

    @IsOptional()
    @IsUrl({}, { message: 'LinkedIn must be a valid URL' })
    linkedin?: string;

    @IsOptional()
    @IsUrl({}, { message: 'Twitter must be a valid URL' })
    twitter?: string;

    @IsOptional()
    @IsUrl({}, { message: 'Portfolio must be a valid URL' })
    portfolio?: string;
}

export class CreatePersonalInfoDto {
    @IsString()
    fullName: string;

    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    about?: string;

    @IsOptional()
    @IsUrl()
    profileImageUrl?: string;

    @IsOptional()
    @IsUrl()
    resumeUrl?: string;

    @IsOptional()
    @IsString()
    location?: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    phone?: string;

    @IsOptional()
    @ValidateNested()
    @Type(() => SocialLinksDto)
    socialLinks?: SocialLinksDto;
}
