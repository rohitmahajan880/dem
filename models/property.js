const { ref } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const propertyShcema = new mongoose.Schema({
    image:{
        type:String,
        default:"https://imgs.search.brave.com/dVcXdr2P_K5S9C8VqeuOmOTBG1OlViIKL-PE7a9pviQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by93aGl0ZS1ob3Vz/ZS13aXRoLWhvdXNl/LXRvcC1pdF8xMTU5/NTM1LTkzMDAuanBn/P3NlbXQ9YWlzX2Nv/dW50cnlfYm9vc3Qm/dz03NDA",
    },
    description: {
        type:String,
    },
    costPerSqInch:{
        type:Number,
    },
    name:String,
    location:String,
})

const Property = new mongoose.model("Property",propertyShcema);
module.exports= Property;