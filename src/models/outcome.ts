import mongoose, { Document, Schema } from 'mongoose';
import { IOutcome } from '../interfaces';

// EXPORT INTERFACE WITH MONGOOSE DOCUMENT
export interface IOutcomeModel extends IOutcome, Document {}

// DEFINE OUTCOME SCHEMA
const OutcomeSchema: Schema = new Schema(
    {
        patientIdentifier: {
            type: String,
            required: [true, 'Patient identifier is required'],
        },
        painScore: {
            type: Number,
            required: [true, 'Pain score is required'],
            min: 1,
            max: 10,
        },
        mobilityScore: {
            type: Number,
            required: [true, 'Mobility score is required'],
            min: 1,
            max: 10,
        },
        dateRecorded: {
            type: Date,
            default: Date.now,
        },
        clinicId: {
            type: Schema.Types.ObjectId,
            ref: 'Clinic',
            required: [true, 'Clinic is required'],
        },
    },
    { timestamps: true }
);

// EXPORT
export default mongoose.model<IOutcomeModel>('Outcome', OutcomeSchema);