import { Request, Response } from "express";
import { menuServices } from "./menu.service";
const createMenu = async (req: Request, res: Response) => {
  try {
    const result = await menuServices.createMenu(req.body);
    res.status(201).json({
      success: true,
      message: "Menu created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getAllMenus = async (req: Request, res: Response) => {
  try {
    const result = await menuServices.getAllMenus();
    res.status(200).json({
      success: true,
      message: "Menus retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getMenuById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await menuServices.getMenuById(id as string);
    if (result) {
      res.status(200).json({
        success: true,
        message: "Menu retrieved successfully",
        data: result,
      });
    } else {
      res.status(404).json({
        success: false,
        message: "Menu not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const menuController = {
  createMenu,
  getAllMenus,
  getMenuById,
};
