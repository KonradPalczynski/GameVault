import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const GameSchema = new Schema({
  title: { type: String, required: true },
  description:  String ,

  platform: { type: String, enum: ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Other"], required: true },
  genre: { type: String, enum: ["Action Adventure", "RPG", "Sports", "Shooter", "Strategy", "Other"], required: true },
  rating: {type: Number, required: true, min: 1, max: 10},
  done: {type: Boolean, default: false},
  created_at: Date,
  updated_at: Date,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

const ratingValidator = (rating) => {
  return Number.isInteger(rating) && rating >= 1 && rating <= 10;
};

GameSchema.path("rating").validate(ratingValidator, "Rating must be a whole number between 1 and 10");


export default mongoose.model('Game', GameSchema);
