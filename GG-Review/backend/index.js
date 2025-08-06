const port = 5000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const { type } = require("os");
const { error } = require("console");
const bcrypt = require("bcrypt");

app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cors());

//Connection
mongoose.connect("mongodb://localhost:27017/Gadget-Review").then(() => console.log("MongoDB Connected")).catch(err => console.log("Mongo Error, err"));


app.get("/", (req,res) => {
    res.send("Express is running")
})


//Image Storage Engine
const storage = multer.diskStorage({
    destination: "./upload/images", // Directory to store uploaded files
    filename: (req, file, cb) => {
        return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({ storage: storage });

// Serve static files from the upload directory
app.use('/images', express.static('upload/images'));

// Handle file upload requests
app.post('/upload', upload.single('gadget'), (req, res) => {
    res.json({
        success: 1,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    });
});

const phoneSchema = new mongoose.Schema(
    {
        id: { type: Number, required: true, },
        brand_name: { type: String, required: true, },
        model_name: { type: String,},
        image_url: { type: String, required: true, },
        os: { type: String, },
        ram: { type: String, },
        cpu_model: { type: String, },
        memory_storage: { type: String, },
        camera: { type: String, },
        display: { type: String, },
        battery: { type: String, },
        connectivity: { type: String, },
        audio: { type: String, },
        additional_info: { type: String, },
        available_colours: { type: String, }
    },
);

const phone = mongoose.model("phone", phoneSchema); //Naming collection

app.post("/add/smartphones", async (req, res) => {
    const body = req.body;

    // Validate required fields
    if (
        !body ||
        !body.id ||
        !body.brand_name ||
        !body.model_name ||
        !body.image_url ||
        !body.os ||
        !body.ram ||
        !body.cpu_model ||
        !body.memory_storage ||
        !body.camera ||
        !body.display ||
        !body.battery ||
        !body.connectivity ||
        !body.audio ||
        !body.additional_info ||
        !body.available_colours 
    ) {
        return res.status(400).json({ msg: "All fields are required..." });
    }

    try {
        // Create a new user with the correct schema field names
        const result = await phone.create({
            id: body.id,
            brand_name: body.brand_name,
            model_name: body.model_name,
            image_url: body.image_url,
            os: body.os,
            ram: body.ram, 
            cpu_model: body.cpu_model,
            memory_storage: body.memory_storage,
            camera: body.camera,
            display: body.display,
            battery: body.battery,
            connectivity: body.connectivity,
            audio: body.audio,
            additional_info: body.additional_info,
            available_colours: body.available_colours,
        });

        return res.status(201).json({ msg: "Success", phone: result });
    } catch (error) {
        // Handle potential errors (e.g., duplicate email)
        console.error(error);
        return res.status(500).json({ msg: "Error creating phone", error });
    }
})

app.get('/get/smartphones', async (req,res) => {
        let phones = await phone.find({});
        console.log("Smartphones Fetched");
        res.send(phones);        
    })

app.delete('/get/removephones', async (req, res) => {
    await phone.findOneAndDelete({id:req.body.id})
    console.log("Phone Removed");
    res.json({
        success: true,
        name: req.body.name,
    })
})

//Schema for laptops

const laptopSchema = new mongoose.Schema(
    {
        id: { type: Number, required: true, },
        brand_name: { type: String, required: true, },
        model_name: { type: String,},
        image_url: { type: String, required: true, },
        processor: { type: String, },
        os: { type: String, },
        ram: { type: String, },
        memory_storage: { type: String, },
        pre_installed_software: { type: String, },
        graphics: { type: String, },
        camera: { type: String, },
        display: { type: String, },
        battery: { type: String, },
        connectivity: { type: String, },
        audio: { type: String, },
        additional_info: { type: String, },
    },
);

const laptop = mongoose.model("laptop", laptopSchema); //Naming collection

app.post("/add/laptops", async (req, res) => {
    const body = req.body;

    // Validate required fields
    if (
        !body ||
        !body.id ||
        !body.brand_name ||
        !body.model_name ||
        !body.image_url ||
        !body.processor ||
        !body.os ||
        !body.ram ||
        !body.memory_storage ||
        !body.pre_installed_software ||
        !body.graphics ||
        !body.camera ||
        !body.display ||
        !body.battery ||
        !body.connectivity ||
        !body.audio ||
        !body.additional_info 
         
    ) {
        return res.status(400).json({ msg: "All fields are required..." });
    }

    try {
        // Create a new user with the correct schema field names
        const result = await laptop.create({
            id: body.id,
            brand_name: body.brand_name,
            model_name: body.model_name,
            image_url: body.image_url,
            processor: body.processor,
            os: body.os,
            ram: body.ram, 
            memory_storage: body.memory_storage,
            pre_installed_software: body.pre_installed_software,
            graphics: body.graphics,
            camera: body.camera,
            display: body.display,
            battery: body.battery,
            connectivity: body.connectivity,
            audio: body.audio,
            additional_info: body.additional_info,
            available_colours: body.available_colours,
        });

        return res.status(201).json({ msg: "Success", laptop: result });
    } catch (error) {
        // Handle potential errors (e.g., duplicate email)
        console.error(error);
        return res.status(500).json({ msg: "Error creating laptop", error });
    }
})

app.get('/get/laptops', async (req,res) => {
    let laptops = await laptop.find({});
    console.log("Laptop Fetched");
    res.send(laptops);        
})

app.delete('/get/removelaptops', async (req, res) => {
await laptop.findOneAndDelete({id:req.body.id})
console.log("Laptop Removed");
res.json({
    success: true,
    name: req.body.name,
})
})

//Schema for smartwatches

const watchSchema = new mongoose.Schema(
    {
        id: { type: Number, required: true, },
        brand_name: { type: String, required: true, },
        model_name: { type: String,},
        image_url: { type: String, required: true, },
        os: { type: String, },
        ram: { type: String, },
        cpu_model: { type: String, },
        memory_storage: { type: String, },
        display: { type: String, },
        battery: { type: String, },
        connectivity: { type: String, },
        audio: { type: String, },
        features: { type: String, },
        safety_features: { type: String, },
        available_colours: { type: String, }
    },
);

const watch = mongoose.model("watch", watchSchema); //Naming collection

app.post("/add/smartwatches", async (req, res) => {
    const body = req.body;

    // Validate required fields
    if (
        !body ||
        !body.id ||
        !body.brand_name ||
        !body.model_name ||
        !body.image_url ||
        !body.os ||
        !body.ram ||
        !body.cpu_model ||
        !body.memory_storage ||
        !body.display ||
        !body.battery ||
        !body.connectivity ||
        !body.audio ||
        !body.features ||
        !body.safety_features ||
        !body.available_colours 
    ) {
        return res.status(400).json({ msg: "All fields are required..." });
    }

    try {
        // Create a new user with the correct schema field names
        const result = await watch.create({
            id: body.id,
            brand_name: body.brand_name,
            model_name: body.model_name,
            image_url: body.image_url,
            os: body.os,
            ram: body.ram, 
            cpu_model: body.cpu_model,
            memory_storage: body.memory_storage,
            display: body.display,
            battery: body.battery,
            connectivity: body.connectivity,
            audio: body.audio,
            features: body.features,
            safety_features: body.available_colours,
            available_colours: body.available_colours,
        });

        return res.status(201).json({ msg: "Success", watch: result });
    } catch (error) {
        // Handle potential errors (e.g., duplicate email)
        console.error(error);
        return res.status(500).json({ msg: "Error creating watch", error });
    }
})

app.get('/get/smartwatches', async (req,res) => {
        let watches = await watch.find({});
        console.log("Smartwatches Fetched");
        res.send(watches);        
    })

app.delete('/get/removewatches', async (req, res) => {
    await watch.findOneAndDelete({id:req.body.id})
    console.log("Watch Removed");
    res.json({
        success: true,
        name: req.body.name,
    })
})

const audioSchema = new mongoose.Schema(
    {
        id: { type: Number, required: true, },
        brand_name: { type: String, required: true, },
        model_name: { type: String,},
        image_url: { type: String, required: true, },
        connectivity: { type: String, },
        battery: { type: String, },
        features: { type: String, },
        Quick_access_controls: { type: String, },
        additional_info: { type: String, }
    },
);

const audio = mongoose.model("audio", audioSchema); //Naming collection

app.post("/add/audio", async (req, res) => {
    const body = req.body;

    // Validate required fields
    if (
        !body ||
        !body.id ||
        !body.brand_name ||
        !body.model_name ||
        !body.image_url ||
        !body.connectivity ||
        !body.battery ||
        !body.features ||
        !body.Quick_access_controls ||
        !body.additional_info
    ) {
        return res.status(400).json({ msg: "All fields are required..." });
    }

    try {
        // Create a new user with the correct schema field names
        const result = await audio.create({
            id: body.id,
            brand_name: body.brand_name,
            model_name: body.model_name,
            image_url: body.image_url,
            connectivity: body.connectivity,
            battery: body.battery,
            features: body.features,
            Quick_access_controls: body.Quick_access_controls,
            additional_info: body.additional_info,
        });

        return res.status(201).json({ msg: "Success", audio: result });
    } catch (error) {
        // Handle potential errors (e.g., duplicate email)
        console.error(error);
        return res.status(500).json({ msg: "Error creating watch", error });
    }
})

app.get('/get/audio', async (req,res) => {
        let audios = await audio.find({});
        console.log("Audio Variables Fetched");
        res.send(audios);        
    })

app.delete('/get/removeaudio', async (req, res) => {
    await watch.findOneAndDelete({id:req.body.id})
    console.log("Audio Variable Removed");
    res.json({
        success: true,
        name: req.body.name,
    })
})


//Schema for user

// User schema remains unchanged
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    rating: { type: Object },
    date: { type: Date, default: Date.now },
});

const User = mongoose.model("user", userSchema);

// Signup route
app.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
  
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ success: false, errors: "Email already in use" });
      }
  
      // Hash the password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      // Create a new user
      const newUser = new User({
        name,
        email,
        password: hashedPassword,
        rating: {}, // Default empty object
      });
  
      await newUser.save();
  
      // Return the response
      res.status(201).json({
        success: true,
        user: { id: newUser._id, name: newUser.name, email: newUser.email },
        token: "YourAuthTokenHere", // Generate token using something like JWT
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, errors: "Server error" });
    }
  });

  app.post('/login', async (req, res) => {
    const { email, password } = req.body;
  
    try {
      // Check if user exists
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ success: false, errors: "Invalid email or password" });
      }
  
      // Compare passwords
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ success: false, errors: "Invalid email or password" });
      }
  
      // Generate and send token (using JWT or another library)
      const token = "YourAuthTokenHere"; // Replace with token generation logic
      res.status(200).json({
        success: true,
        user: { id: user._id, name: user.name, email: user.email },
        token,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, errors: "Server error" });
    }
  });


// Schema for review

const reviewSchema = new mongoose.Schema({
    gadget_id: { type: Number, required: true, },
    user_name: { type: String, required: true, },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, },
    created_at: { type: Date, default: Date.now },
  });
  
const review = mongoose.model("review", reviewSchema);

app.post("/postreviews", async (req, res) => {
    const body = req.body;

    // Validate required fields
    if (
        !body ||
        !body.gadget_id ||
        !body.user_name ||
        !body.rating ||
        !body.comment 
    ) {
        return res.status(400).json({ msg: "All fields are required..." });
    }

    try {
        // Create a new user with the correct schema field names
        const result = await review.create({
            gadget_id: body.gadget_id,
            user_name: body.user_name, 
            rating: body.rating,
            comment: body.comment,
        });

        return res.status(201).json({ msg: "Success", review: result });
    } catch (error) {
        // Handle potential errors (e.g., duplicate email)
        console.error(error);
        return res.status(500).json({ msg: "Error creating watch", error });
    }
})

app.get('/reviews/:gadget_id', async (req,res) => {
        const reviews = await review.find({gadget_id:req.params.gadget_id});
        console.log("Reviews Fetched");
        res.send(reviews);        
    })

    app.get('/reviews1', async (req, res) => {
        const { user_name } = req.query; // Get user_name from query params
        
        if (!user_name) {
          return res.status(400).json({ error: 'User name is required' });
        }
      
        try {
          const reviews = await review.find({ user_name });
          res.status(200).json(reviews);
        } catch (error) {
          res.status(500).json({ error: 'Error fetching reviews' });
        }
      });
      



app.listen(port, (error) => {
    if(!error){
        console.log("Server is running at port " + port);
    }else{
        console.log("Error: " + error);
    }
})