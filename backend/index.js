require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");

const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");
const { OtpModel } = require("./model/OtpModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

// app.get("/addHoldings", async (req, res) => {
//   let tempHoldings = [
//     {
//       name: "BHARTIARTL",
//       qty: 2,
//       avg: 538.05,
//       price: 541.15,
//       net: "+0.58%",
//       day: "+2.99%",
//     },
//     {
//       name: "HDFCBANK",
//       qty: 2,
//       avg: 1383.4,
//       price: 1522.35,
//       net: "+10.04%",
//       day: "+0.11%",
//     },
//     {
//       name: "HINDUNILVR",
//       qty: 1,
//       avg: 2335.85,
//       price: 2417.4,
//       net: "+3.49%",
//       day: "+0.21%",
//     },
//     {
//       name: "INFY",
//       qty: 1,
//       avg: 1350.5,
//       price: 1555.45,
//       net: "+15.18%",
//       day: "-1.60%",
//       isLoss: true,
//     },
//     {
//       name: "ITC",
//       qty: 5,
//       avg: 202.0,
//       price: 207.9,
//       net: "+2.92%",
//       day: "+0.80%",
//     },
//     {
//       name: "KPITTECH",
//       qty: 5,
//       avg: 250.3,
//       price: 266.45,
//       net: "+6.45%",
//       day: "+3.54%",
//     },
//     {
//       name: "M&M",
//       qty: 2,
//       avg: 809.9,
//       price: 779.8,
//       net: "-3.72%",
//       day: "-0.01%",
//       isLoss: true,
//     },
//     {
//       name: "RELIANCE",
//       qty: 1,
//       avg: 2193.7,
//       price: 2112.4,
//       net: "-3.71%",
//       day: "+1.44%",
//     },
//     {
//       name: "SBIN",
//       qty: 4,
//       avg: 324.35,
//       price: 430.2,
//       net: "+32.63%",
//       day: "-0.34%",
//       isLoss: true,
//     },
//     {
//       name: "SGBMAY29",
//       qty: 2,
//       avg: 4727.0,
//       price: 4719.0,
//       net: "-0.17%",
//       day: "+0.15%",
//     },
//     {
//       name: "TATAPOWER",
//       qty: 5,
//       avg: 104.2,
//       price: 124.15,
//       net: "+19.15%",
//       day: "-0.24%",
//       isLoss: true,
//     },
//     {
//       name: "TCS",
//       qty: 1,
//       avg: 3041.7,
//       price: 3194.8,
//       net: "+5.03%",
//       day: "-0.25%",
//       isLoss: true,
//     },
//     {
//       name: "WIPRO",
//       qty: 4,
//       avg: 489.3,
//       price: 577.75,
//       net: "+18.08%",
//       day: "+0.32%",
//     },
//   ];

//   tempHoldings.forEach((item) => {
//     let newHolding = new HoldingsModel({
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.day,
//       day: item.day,
//     });

//     newHolding.save();
//   });
//   res.send("Done!");
// });

// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });

//     newPosition.save();
//   });
//   res.send("Done!");
// });

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post("/newOrder", async (req, res) => {
  const { name, qty, price, mode, mobile } = req.body;

  try {
    // If mobile is provided, check and deduct funds
    if (mobile) {
      const user = await UserModel.findOne({ mobile });
      if (!user) return res.status(404).json({ error: "User not found" });

      const totalCost = qty * price;

      if (mode === "BUY") {
        if (user.funds < totalCost) {
          return res.status(400).json({ error: "Insufficient funds" });
        }
        // Deduct funds
        user.funds -= totalCost;
      } else if (mode === "SELL") {
        // Add funds back on sell
        user.funds += totalCost;
      }

      await user.save();
    }

    let newOrder = new OrdersModel({
      name,
      qty,
      price,
      mode,
      mobile,
    });

    await newOrder.save();
    
    // Also add to positions for this mock engine
    let newPosition = new PositionsModel({
      product: "CNC",
      name: name,
      qty: mode === "BUY" ? qty : -qty,
      avg: price,
      price: price,
      net: "0.00%",
      day: "0.00%",
      isLoss: false,
    });
    await newPosition.save();

    res.json({ message: "Order placed successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to place order", details: err.message });
  }
});

app.get("/allOrders/:mobile", async (req, res) => {
  try {
    const orders = await OrdersModel.find({ mobile: req.params.mobile }).sort({ date: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

app.get("/funds/:mobile", async (req, res) => {
  try {
    const user = await UserModel.findOne({ mobile: req.params.mobile });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ funds: user.funds });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch funds" });
  }
});

// AUTH ROUTES
app.post("/auth/generate-otp", async (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ error: "Mobile number is required" });

  let existingOtp = await OtpModel.findOne({ mobile });
  if (existingOtp && existingOtp.attempts >= 3) {
    return res.status(429).json({ error: "Max OTP attempts reached. Please wait 5 minutes." });
  }

  const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit OTP

  if (existingOtp) {
    existingOtp.otp = generatedOtp;
    existingOtp.attempts += 1;
    await existingOtp.save();
  } else {
    const newOtp = new OtpModel({ mobile, otp: generatedOtp, attempts: 1 });
    await newOtp.save();
  }

  console.log(`\n=========================================`);
  console.log(`🔑 OTP for ${mobile}: ${generatedOtp}`);
  console.log(`⏰ This OTP will expire in 5 minutes.`);
  console.log(`=========================================\n`);

  res.json({ message: "OTP generated successfully", attempts: existingOtp ? existingOtp.attempts + 1 : 1 });
});

app.post("/auth/verify-otp", async (req, res) => {
  const { mobile, otp } = req.body;
  const validOtp = await OtpModel.findOne({ mobile, otp });

  if (!validOtp) {
    return res.status(400).json({ error: "Invalid or expired OTP" });
  }

  // Delete OTP after successful verification so it can't be reused
  await OtpModel.deleteOne({ _id: validOtp._id });

  // Check if user already exists
  const existingUser = await UserModel.findOne({ mobile });
  
  res.json({ 
    message: "OTP verified successfully", 
    isRegistered: !!existingUser 
  });
});

app.post("/auth/signup", async (req, res) => {
  const { mobile, firstName, lastName, address, aadhar, pan } = req.body;

  try {
    const existingUser = await UserModel.findOne({ mobile });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this mobile number" });
    }

    const newUser = new UserModel({
      mobile, firstName, lastName, address, aadhar, pan
    });

    await newUser.save();
    res.json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ error: "Registration failed", details: err.message });
  }
});

app.get("/auth/profile/:mobile", async (req, res) => {
  const user = await UserModel.findOne({ mobile: req.params.mobile });
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

app.listen(PORT, () => {
  console.log("App started!");
  mongoose.connect(uri);
  console.log("DB started!");
});
