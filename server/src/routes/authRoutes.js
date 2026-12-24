import { Router } from 'express'
import { login, me, listAdmins, createAdmin, updateAdmin, deleteAdmin, changePassword } from '../controllers/authController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

router.post('/login', login)
router.get('/me', protect, me)
router.put('/password', protect, changePassword)

// Admin user management – super admin only
router.get('/admins', protect, authorize('super_admin'), listAdmins)
router.post('/admins', protect, authorize('super_admin'), createAdmin)
router.put('/admins/:id', protect, authorize('super_admin'), updateAdmin)
router.delete('/admins/:id', protect, authorize('super_admin'), deleteAdmin)

export default router
