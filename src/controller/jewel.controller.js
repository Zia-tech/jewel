const Jewel= require('../model/jewel.model');

const createJewel = async (req, res) => {
    try {
        const jewel = new Jewel(req.body);
        await jewel.save();
        res.status(201).json({
            success: true,
            message: 'jewel created successfully',
            data: jewel,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error creating jewel',
            data: error,
        });
    }
};

const getAllJewel = async (req, res) => {
    try {
        const jewel = await Jewel.find();
        res.status(200).json({
            success: true,
            message: 'jewel retrieved successfully',
            data: jewel,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error retrieving jewel',
            data: error,
        });
    }
};

  const getJewelById= async (req,res) => {
    try{
        const jewel= await Jewel.findById(req.params.id);

    
    if (!jewel) {
        return res.status(404).json({
            success:false,
            message:'jewel not found',
        })
    }
    res.status(200).json({
        sucess:true,
        message:'jewel retrieved successfully',
        data:jewel,
    });

    
  } catch (error) {
    res.status(400).json({
        success: false,
        message: 'error retrieving jewel',
        data: error
    })
  };
  }
const updateJewel = async (req, res) => {
    try {
        const jewel = await Jewel.findByIdAndUpdate(req.params.id ,req.body, {new: true});
        if (!jewel) {
            return res.status(404).json({
                success: false,
                message: 'jewel not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'jewel updated successfully',
            data: jewel,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating jewel',
            data: error,
        });
    }
};
const deleteJewel = async (req, res) => {
    try {
        const jewel = await Jewel.findByIdAndDelete(req.params.id);
        if (!jewel) {
            return res.status(404).json({
                success: false,
                message: 'jewel not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'jewel deleted successfully',
            data: jewel,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error deleting jewel',
            data: error,
        });
    }
};
module.exports = {
    createJewel,
    getAllJewel,
    getJewelById,
    updateJewel,
    deleteJewel,
};
