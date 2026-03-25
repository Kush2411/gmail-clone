import Email from "../models/email.model.js";

export const createEmail = async (req, res) => {
  try {
    const userId = req.id;
    const { to, subject, message } = req.body;

    if (!to || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const email = await Email.create({
      to,
      subject,
      message,
      userId,
    });

    return res.status(200).json({
      success: "true",
      message: "Email Create successfully",
      data: email,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getEmail = async (req, res) => {
  try {
    const email = await Email.find({});

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email data get successfully",
      data: email,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getEmailById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Email Id required",
      });
    }

    const email = await Email.findById(id);

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email data get successfully",
      data: email,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteEmail = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Email Id required",
      });
    }

    const email = await Email.findByIdAndDelete(id);

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email delete successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateEmail = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Email Id required",
      });
    }

    const { to, subject, message } = req.body;

    if (!to || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const email = await Email.findByIdAndUpdate(
      id,
      {
        to,
        subject,
        message,
      },
      { new: true },
    );

    return res.status(200).json({
      success: true,
      message: "Email update successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
