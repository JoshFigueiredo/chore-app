import { Response } from 'express';
import { authService } from '../services/authService';
import { AuthRequest } from '../middleware/auth.middleware';
import { loginSchema, createUserSchema } from '../validators/auth.validator';
import { verifyRefreshToken, generateAccessToken, JwtPayload } from '../utils/jwt';

export class AuthController {
  async login(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { username, password } = loginSchema.parse(req.body);

      const { user, accessToken, refreshToken } = await authService.login(username, password);

      // Set refresh token as httpOnly cookie
      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.json({
        user,
        token: accessToken,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(401).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  async logout(req: AuthRequest, res: Response): Promise<void> {
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
  }

  async refresh(req: AuthRequest, res: Response): Promise<void> {
    try {
      const refreshToken = req.cookies?.refreshToken;

      if (!refreshToken) {
        res.status(401).json({ error: 'No refresh token provided' });
        return;
      }

      const decoded = verifyRefreshToken(refreshToken);

      const user = await authService.getUserById(decoded.userId);

      if (!user) {
        res.status(401).json({ error: 'User not found' });
        return;
      }

      const payload: JwtPayload = {
        userId: user.id,
        username: user.username,
      };

      const newAccessToken = generateAccessToken(payload);

      res.json({
        user,
        token: newAccessToken,
      });
    } catch (error) {
      res.status(401).json({ error: 'Invalid or expired refresh token' });
    }
  }

  async me(req: AuthRequest, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = req.user;

    res.json({ user: userWithoutPassword });
  }

  async createUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { username, password, name, email } = createUserSchema.parse(req.body);

      const user = await authService.createUser(username, password, name, email);

      res.status(201).json({ user });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  }
}

export const authController = new AuthController();
