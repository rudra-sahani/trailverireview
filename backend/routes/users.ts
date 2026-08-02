import { Router, Response } from 'express';
import { usersRepository } from '../repositories/db.js';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.js';
import { rbacMiddleware } from '../middleware/rbac.js';

const router = Router();

// GET /api/v1/users/team
router.get('/team', authMiddleware, rbacMiddleware(['MANAGER', 'HR_ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  const currentUserId = req.user!.id;
  let teamMembers = await usersRepository.findByManagerId(currentUserId);
  if (req.user!.role === 'HR_ADMIN') {
    const allUsers = await usersRepository.findAll();
    teamMembers = allUsers.filter(u => u.role === 'EMPLOYEE');
  }

  return res.json({
    success: true,
    data: teamMembers,
    timestamp: new Date().toISOString()
  });
});

// GET /api/v1/users
router.get('/', authMiddleware, rbacMiddleware(['HR_ADMIN', 'MANAGER']), async (req: AuthenticatedRequest, res: Response) => {
  const users = await usersRepository.findAll();
  return res.json({
    success: true,
    data: users,
    timestamp: new Date().toISOString()
  });
});

// GET /api/v1/users/:id
router.get('/:id', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const targetId = req.params.id;
  if (req.user!.role === 'EMPLOYEE' && req.user!.id !== targetId) {
    return res.status(403).json({
      success: false,
      error: { code: 'ERR_FORBIDDEN', message: 'Employees can only view their own user profile' },
      timestamp: new Date().toISOString()
    });
  }

  const user = await usersRepository.findById(targetId);
  if (!user) {
    return res.status(404).json({
      success: false,
      error: { code: 'ERR_NOT_FOUND', message: 'User profile not found' },
      timestamp: new Date().toISOString()
    });
  }

  return res.json({
    success: true,
    data: user,
    timestamp: new Date().toISOString()
  });
});

export default router;
