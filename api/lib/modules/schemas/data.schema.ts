import { Schema, model } from 'mongoose';
import { IData } from "../models/data.model";

export const DataSchema: Schema = new Schema({
    title: { 
      type: String, 
      required: [true, 'Tytuł jest wymagany'],
      trim: true,
      minlenght: [3, 'Tytuł misi mieć co najmniej 3 znaki'],
      maxlength: [100, 'Tytuł może mieć maksymalnie 100 znaków'],
      unique: true
    },
    text: { type: String, required: true, trim: true },
    image: { type: String, required: true, trum: true },
}, { timestamps: true });

export default model<IData>('Post-AN', DataSchema);
