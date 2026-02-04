import { AuthService } from '../../../src/services/authService';

// Mock prisma
jest.mock('../../../src/utils/prisma', () => ({
  default: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  },
}));

// Mock bcrypt
jest.mock('bcrypt', () => ({
  hash: jest.fn().mockResolvedValue('hashed-password'),
  compare: jest.fn(),
}));

// Mock jwt utils
jest.mock('../../../src/utils/jwt', () => ({
  generateAccessToken: jest.fn().mockReturnValue('access-token'),
  generateRefreshToken: jest.fn().mockReturnValue('refresh-token'),
}));

import prisma from '../../../src/utils/prisma';
import bcrypt from 'bcrypt';

const mockUser = {
  id: 'user-1',
  username: 'testuser',
  password: 'hashed-password',
  name: 'Test User',
  email: 'test@example.com',
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return tokens and user on valid credentials', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await authService.login('testuser', 'password123');

      expect(result).toEqual({
        user: {
          id: mockUser.id,
          username: mockUser.username,
          name: mockUser.name,
          email: mockUser.email,
          isActive: mockUser.isActive,
          createdAt: mockUser.createdAt,
          updatedAt: mockUser.updatedAt,
        },
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
      });
    });

    it('should throw error for non-existent user', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(authService.login('unknown', 'password')).rejects.toThrow('Invalid credentials');
    });

    it('should throw error for wrong password', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(authService.login('testuser', 'wrongpassword')).rejects.toThrow(
        'Invalid credentials'
      );
    });

    it('should throw error for inactive user', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        ...mockUser,
        isActive: false,
      });

      await expect(authService.login('testuser', 'password123')).rejects.toThrow(
        'User account is inactive'
      );
    });
  });

  describe('createUser', () => {
    it('should hash password and create user', async () => {
      (prisma.user.create as jest.Mock).mockResolvedValue(mockUser);

      const result = await authService.createUser('testuser', 'password123', 'Test User');

      expect(bcrypt.hash).toHaveBeenCalledWith('password123', 10);
      expect(result).not.toHaveProperty('password');
      expect(result.username).toBe('testuser');
    });
  });

  describe('getUserById', () => {
    it('should return user without password', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);

      const result = await authService.getUserById('user-1');

      expect(result).not.toHaveProperty('password');
      expect(result?.id).toBe('user-1');
    });

    it('should return null for non-existent user', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await authService.getUserById('non-existent');

      expect(result).toBeNull();
    });
  });
});
