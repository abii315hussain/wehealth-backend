import { Types } from 'mongoose';

export interface IOutcome {
    patientIdentifier: string;
    painScore: number;
    mobilityScore: number;
    dateRecorded?: Date;
    clinicId: Types.ObjectId;
}