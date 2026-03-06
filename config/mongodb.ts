import { error } from "console"
import dns from "dns"

dns.setServers(['8.8.8.8', '8.8.4.4']);
import mongoose from "mongoose";

let isConnected = false; // Track connection state


export async function Connect() {
  if (isConnected) return;

  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    isConnected = true;
    console.log(" MongoDB connected successfully");
  } catch (error) {
    console.error(" MongoDB connection error:", error);
    throw error;
  }
}
