import mongoose, { Document, Schema } from 'mongoose';
import { IClinic } from '../interfaces';

// EXPORT INTERFACE WITH MONGOOSE DOCUMENT
export interface IClinicModel extends IClinic, Document {}

// DEFINE CLINIC SCHEMA
const ClinicSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Clinic name is required'],
        },
        code: {
            type: String,
            required: [true, 'Clinic code is required'],
            unique: true,
        },
    },
    { timestamps: true }
);

// EXPORT
export default mongoose.model<IClinicModel>('Clinic', ClinicSchema);