const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['job','event','message','registration','approval','system'], required: true },
  title: { type: String, required: true },
  body:  { type: String, required: true },
  link:  { type: String, default: '' },   // frontend tab to open
  isRead:{ type: Boolean, default: false },
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

notificationSchema.index({ recipient: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
