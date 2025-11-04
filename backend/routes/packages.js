const express = require('express');
const multer = require('multer');
const path = require('path');
const PackageController = require('../controllers/packageController');

const router = express.Router();

// Configuration de multer pour l'upload d'images
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, '..', 'uploads', 'packages');
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'package-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('Seuls les fichiers image (jpg, jpeg, png, gif) sont autorisés'));
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: fileFilter
});

// Middleware pour récupérer l'image actuelle lors de la mise à jour
const getCurrentImage = async (req, res, next) => {
    if (req.method === 'PUT' && !req.file) {
        try {
            const Package = require('../models/Package');
            const package = await Package.findById(req.params.id);
            if (package && package.image) {
                req.currentImage = path.join(__dirname, '..', package.image);
            }
        } catch (error) {
            console.error('Erreur lors de la récupération de l\'image actuelle:', error);
        }
    }
    next();
};

// Routes publiques
router.get('/', PackageController.getAllPackages);
router.get('/categories', PackageController.getCategories);
router.get('/:id', PackageController.getPackageById);

// Routes protégées (CRUD complet)
router.post('/', upload.single('image'), PackageController.createPackage);
router.put('/:id', getCurrentImage, upload.single('image'), PackageController.updatePackage);
router.delete('/:id', PackageController.deletePackage);

module.exports = router;