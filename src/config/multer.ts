import multer from "multer";
import { Request } from "express";
import path from "path";
import { AppError } from "../utils/app-error.js";
import { httpStatusText } from "../utils/http-status-text.js";

const allowedExtensions = [".stl", ".step", ".dxf", ".obj", ".3mf"];

const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const fileFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new AppError("Invalid file type", httpStatusText.ERROR, 400));
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});
