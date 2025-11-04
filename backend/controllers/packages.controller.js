const fs = require('fs').promises;
const path = require('path');
const Package = require('../models/Package');

class PackageController {
    // Afficher tous les forfaits
    static async getAllPackages(req, res) {
        try {
            const packages = await Package.findAll();
            res.status(200).json({
                success: true,
                count: packages.length,
                data: packages
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    // Récupérer un forfait spécifique
    static async getPackageById(req, res) {
        try {
            const { id } = req.params;
            const package = await Package.findById(id);
            
            res.status(200).json({
                success: true,
                data: package
            });
        } catch (error) {
            if (error.message === 'Forfait non trouvé') {
                return res.status(404).json({
                    success: false,
                    error: 'Forfait non trouvé'
                });
            }
            
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    // Créer un nouveau forfait
    static async createPackage(req, res) {
        try {
            const packageData = req.body;
            const imagePath = req.file ? req.file.path.replace(/\\/g, '/') : null;
            
            const newPackage = await Package.create(packageData, imagePath);
            
            res.status(201).json({
                success: true,
                message: 'Forfait créé avec succès',
                data: newPackage
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    // Mettre à jour un forfait
    static async updatePackage(req, res) {
        try {
            const { id } = req.params;
            const packageData = req.body;
            const imagePath = req.file ? req.file.path.replace(/\\/g, '/') : null;
            
            // Supprimer l'ancienne image si une nouvelle est uploadée
            if (req.file && req.currentImage) {
                try {
                    await fs.unlink(req.currentImage);
                } catch (unlinkError) {
                    console.warn('Impossible de supprimer l\'ancienne image:', unlinkError.message);
                }
            }
            
            const updatedPackage = await Package.update(id, packageData, imagePath);
            
            res.status(200).json({
                success: true,
                message: 'Forfait mis à jour avec succès',
                data: updatedPackage
            });
        } catch (error) {
            if (error.message === 'Aucun forfait modifié') {
                return res.status(404).json({
                    success: false,
                    error: 'Forfait non trouvé'
                });
            }
            
            res.status(400).json({
                success: false,
                error: error.message
            });
        }
    }

    // Supprimer un forfait
    static async deletePackage(req, res) {
        try {
            const { id } = req.params;
            const deletedPackage = await Package.delete(id);
            
            // Supprimer l'image du système de fichiers
            if (deletedPackage.imagePath) {
                const fullPath = path.join(__dirname, '..', deletedPackage.imagePath);
                try {
                    await fs.unlink(fullPath);
                    console.log('🗑️ Image supprimée:', deletedPackage.imagePath);
                } catch (unlinkError) {
                    console.warn('Impossible de supprimer l\'image:', unlinkError.message);
                }
            }
            
            res.status(200).json({
                success: true,
                message: 'Forfait supprimé avec succès',
                data: { id: deletedPackage.id }
            });
        } catch (error) {
            if (error.message === 'Aucun forfait supprimé') {
                return res.status(404).json({
                    success: false,
                    error: 'Forfait non trouvé'
                });
            }
            
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    // Récupérer les catégories
    static async getCategories(req, res) {
        try {
            const categories = await Package.getCategories();
            res.status(200).json({
                success: true,
                count: categories.length,
                data: categories
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = PackageController;