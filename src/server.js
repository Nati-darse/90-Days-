import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { supabase } from "./supabaseClient.js";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Test route
app.get("/", (req, res) => {
  res.send("Server is running...");
});



app.get("/events", async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("events")
      .select("*");

    if (error) {
      throw error;
    }

    return res.json(data);
  } catch (err) {
    next(err);
  }
  
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: err.message,
  });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});