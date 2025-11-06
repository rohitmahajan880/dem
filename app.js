const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
// const ExpressError = require("./utils/ExpressError.js")
// const wrapAsync = require("./utils/wrapAsync.js");
const Property = require("./models/property.js");


let mongo_url = "mongodb://127.0.0.1:27017/wellax";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

async function main() {
    await mongoose.connect(mongo_url);
}
main()
    .then(() => {
        console.log("DB connected");
    })
    .catch((err) => {
        console.log(`some DB error occured ${err} `)
    })


async function insertSampleProperty() {
  try {
    const sample = new Property({
      image:"https://i.postimg.cc/Tw06gzVG/Wellax-Reality-Plan-pdf.png",
      location: "SeaWoods",
      costPerSqInch: 1600,
      name:"wellax2",
      description:"loremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremlorem"
    });

    await sample.save();
    console.log("Sample property inserted:", sample);
  } catch (err) {
    console.error("Error inserting sample property:", err);
  }
} 
// insertSampleProperty();



app.listen(4090, () => {
    console.log("listening to port 4090")
});

app.get("/",async (req, res) => {
    res.render("home.ejs");
})

app.get("/allProjects", (req, res) => {
    res.render("")
})

app.get("/enquire", (req, res) => {
    res.render("enquiry.ejs");
})

app.post("/enquire/new", (req, res) => {
    let { enquiry, email, password } = req.body;
    console.log(enquiry, email, password);
})

app.get("/projects/:name",async(req,res)=>{
    let projectName = req.params.name;
    const property = await Property.findOne({name: projectName});
    console.log(property);
    res.render("propertyShow.ejs",{ property });
})


// app.get("/:id/calculator",async(req,res)=>{
//     res.render("calculator.ejs")
// })
app.get("/property/:id/calculator", async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.send("Property not found");

        // Render form with default values
        res.render("calculator.ejs", {
            property,
            formData: {
                area: 0,
                development: 0,
                parking: 0,
                clubhouse: 0,
                society: 0,
                grill: 0,
                documentFees: 0,
                floorRise: 0,
                basic: 0,
                total: 0
            }
        });
    } catch (err) {
        console.error(err);
        res.send("Error loading calculator");
    }
});


app.post("/property/:id/calculator", async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.send("Property not found");

        // Extract inputs from form
        const {
            area,
            development,
            parking,
            clubhouse,
            society,
            grill,
            documentFees,
            floorRise
        } = req.body;

        const costPerSqInch = property.costPerSqInch || 0;
        const basic = (parseFloat(area) || 0) * costPerSqInch;

        const total = basic
            + (parseFloat(development) || 0)
            + (parseFloat(parking) || 0)
            + (parseFloat(clubhouse) || 0)
            + (parseFloat(society) || 0)
            + (parseFloat(grill) || 0)
            + (parseFloat(documentFees) || 0)
            + (parseFloat(floorRise) || 0);

        // Render same calculator page with updated values
        res.render("calculator.ejs", {
            property,
            formData: {
                area,
                development,
                parking,
                clubhouse,
                society,
                grill,
                documentFees,
                floorRise,
                basic,
                total
            }
        });
    } catch (err) {
        console.error(err);
        res.send("Error calculating total");
    }
});
