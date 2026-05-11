const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
})

const noteModel = mongoose.model("Note", noteSchema);
// noteModel ek model hai jisme hum apne noteSchema ko pass karte hai. Isse hum apne database me notes collection create kar sakte hai jisme title aur description fields honge.
// yahan "Note" collection ka naam hai jisme hum apne data ko store karenge. Note collection me hum apne notes ko store karenge jisme title aur description fields honge.
module.exports = noteModel; // export the noteModel to use it in other files