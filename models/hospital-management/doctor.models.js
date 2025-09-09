import mongoose from 'mongoose';
import { Hospital } from './hospital.models';

const workingHrsSchema = new mongoose.Schema({
  hospitalname: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
  },
  workerHrs: {
    type: Number,
    required: true,
  },
});
const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true,
    },
    qualification: {
      type: Number,
      required: true,
    },
    experienceInyears: {
      type: Number,
      default: 0,
    },
    workInHospitals: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hospital',
      },
    ],
    workingHrs: [workingHrsSchema],
  },
  { timestamps: true }
);

export const Doctor = mongoose.model('Doctor', doctorSchema);
