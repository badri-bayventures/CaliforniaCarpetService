import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/quote", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      const quoteRequest = await storage.createQuoteRequest(validatedData);
      
      console.log("New quote request received:", {
        id: quoteRequest.id,
        name: quoteRequest.name,
        email: quoteRequest.email,
        service: quoteRequest.service,
      });
      
      res.status(201).json({
        success: true,
        message: "Quote request submitted successfully",
        id: quoteRequest.id,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      } else {
        console.error("Error creating quote request:", error);
        res.status(500).json({
          success: false,
          message: "An error occurred while processing your request",
        });
      }
    }
  });

  return httpServer;
}
