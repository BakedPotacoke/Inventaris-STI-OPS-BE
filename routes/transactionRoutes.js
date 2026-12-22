import express from 'express';
import { getAllTransactions, getMyTransactions, getSummary, updateTransactionStatus, processReturn } from '../controller/transactionController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';
import upload, { processAndUploadImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// GET /api/transactions/me — riwayat transaksi milik user yang sedang login
// PENTING: harus di atas /:id agar Express tidak mengira 'me' adalah sebuah ID
router.get('/me', verifyToken, getMyTransactions);

// GET /api/transactions/summary — ringkasan { total, dipinjam, selesai }
// PENTING: harus di atas /:id agar Express tidak mengira 'summary' adalah sebuah ID
router.get('/summary', verifyToken, getSummary);

// GET /api/transactions — seluruh riwayat transaksi (admin only)
router.get('/', verifyToken, isAdmin, getAllTransactions);

// POST /api/transactions/:id/return — proses pengembalian langsung oleh admin (wajib foto bukti)
router.post('/:id/return', verifyToken, isAdmin, upload.single('foto'), processAndUploadImage, processReturn);

// PATCH /api/transactions/:id/status — update status transaksi (admin only)
// body: { status: 'dipinjam' | 'selesai' }
router.patch('/:id/status', verifyToken, isAdmin, updateTransactionStatus);

export default router;