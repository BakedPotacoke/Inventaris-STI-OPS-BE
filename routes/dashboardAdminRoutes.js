import express from 'express';
import { getDashboardSummary } from '../controller/dashboardController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Endpoint untuk summary dashboard admin (proteksi login + role admin)
router.get('/summary', verifyToken, isAdmin, getDashboardSummary);

export default router;
