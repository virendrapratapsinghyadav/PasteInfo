import mongoose from "mongoose";
import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import PasteModel from "../models/paste.models.js";
import UserModel from "../models/user.models.js";

//Create new Paste
const createPaste = async (req, res) => {
  try {
    const { title, description } = req.body;
    const newPaste = new PasteModel({
      title,
      description,
      user: req.user._id, //link the paste to logged in user
    });

    const savedPaste = await newPaste.save();

    res
      .status(201)
      .json(new apiResponse(200, savedPaste, "Paste created successfully"));
  } catch (error) {
    throw new apiError(500, "Failed to create paste")
  }
};

//Read Paste
const viewPaste = async (req, res) => {
    try {
       const pasteId = req.params.id;

       if (!mongoose.Types.ObjectId.isValid(pasteId)) {
      throw new apiError(400, "Invalid Paste ID");
    }

    const paste = await PasteModel.findById(pasteId).populate('user','name email')

    if(!paste){
        throw new apiError(404, "Paste not found")
    }
    res.status(200)
    .json(
        new apiResponse(200, paste, "View paste Successfull")
    ) 
    } catch (error) {
        throw new apiError(500, "Failed to view Paste")
    }
};

//Update paste
const updatePaste = async (req, res) => {
    try {
        const pasteId = req.params.id;
        const {title, description} = req.body;
        if (!mongoose.Types.ObjectId.isValid(pasteId)) {
      throw new apiError(400, "Invalid Paste ID");
    }
        const paste = await PasteModel.findById(pasteId);


        if(!paste){
            throw new apiError(404, "Paste not found")
        }

        paste.title = title || paste.title;
        paste.description = description || paste.description;

        const updatedPaste = await paste.save();

        res.status(200)
        .json(
            new apiResponse(200, updatedPaste, "Paste updated successfully")
        );
    } catch (error) {
        throw new apiError(500, "Failed to update paste")
    }
};

//Delete Paste
const deletePaste = async (req, res) => {
    try {
        const pasteId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(pasteId)) {
      throw new apiError(400, "Invalid Paste ID");
    }

    const paste = await PasteModel.findById(pasteId);
    if(!paste){
        throw new apiError(404, "Paste not found")
    }
    await paste.deleteOne();
    res.status(200)
    .json(
        new apiResponse(200, {}, "Paste deleted successfully")
    )
    } catch (error) {
        throw new apiError(500, "Failed to delete paste")
    }
};



export {createPaste, viewPaste, updatePaste, deletePaste};
