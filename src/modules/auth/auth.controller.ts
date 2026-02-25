import { Request, Response } from "express";
import { authServices } from "./auth.service";
const register = async (req: Request, res: Response) => {
  console.log("Register endpoint hit");
  try {
    const { name, email, password, role } = req.body;
    // console.log("Received data:", { name, email, role });
    const result = await authServices.register(name, email, password, role);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error in register controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const result = await authServices.login(email, password);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    console.error("Error in login controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const authController = {
  register,
  login,
};
