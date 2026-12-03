const multer = require("multer");
const path = require("path");

// ================= STORAGE =================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + "-" + file.originalname
        );
    }

});

// ================= FILE FILTER =================

const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        ".pdf"
    ];

    const extension = path
        .extname(file.originalname)
        .toLowerCase();

    if (allowedTypes.includes(extension)) {

        cb(null, true);

    } else {

        cb(new Error("Only PDF files are allowed."));

    }

};

// ================= MULTER =================

const upload = multer({

    storage,
    fileFilter

});

module.exports = upload;