import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class PersonalInfo extends Document {
    @Prop({ required: true })
    fullName: string;

    @Prop({ required: true })
    title: string; // e.g. "Full Stack Developer"

    @Prop()
    about: string;

    @Prop()
    profileImageUrl: string; // from S3

    @Prop()
    resumeUrl: string; // from S3

    @Prop()
    location: string;

    @Prop({ required: true })
    email: string;

    @Prop()
    phone: string;

    @Prop({
        type: {
            github: { type: String },
            linkedin: { type: String },
            twitter: { type: String },
            portfolio: { type: String },
        },
        default: {},
    })
    socialLinks: {
        github?: string;
        linkedin?: string;
        twitter?: string;
        portfolio?: string;
    };
}

export const PersonalInfoSchema = SchemaFactory.createForClass(PersonalInfo);
