import mongoose, { Schema } from 'mongoose';

const PostSchema = new Schema({
  userId:   { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content:  { type: String },
  image:    { type: String },
  likes:    [{ type: Schema.Types.ObjectId, ref: 'User' }],
  comments: [{
    userId:    { type: Schema.Types.ObjectId, ref: 'User' },
    text:      String,
    createdAt: { type: Date, default: Date.now },
  }],
  tags:     [String],
  createdAt:{ type: Date, default: Date.now },
});

export default mongoose.models.Post || mongoose.model('Post', PostSchema);
