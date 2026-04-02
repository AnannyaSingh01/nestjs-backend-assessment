import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';

jest.mock('bcrypt', () => ({
  genSalt: jest.fn(),
  hash: jest.fn(),
  compare: jest.fn(),
}));

const mockUsersService = () => ({
  create: jest.fn(),
  findByEmail: jest.fn(),
});

const mockJwtService = () => ({
  sign: jest.fn(),
});

describe('AuthService', () => {
  let authService: AuthService;
  let usersService;
  let jwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useFactory: mockUsersService },
        { provide: JwtService, useFactory: mockJwtService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
  });

  describe('register', () => {
    it('successfully registers a user', async () => {
      usersService.create.mockResolvedValue('someUser');
      const result = await authService.register({ email: 'test@test.com', password: 'password123' });
      expect(usersService.create).toHaveBeenCalled();
      expect(result).toEqual({ message: 'User successfully registered' });
    });
  });

  describe('login', () => {
    it('returns an access token for valid credentials', async () => {
      // Mock bcrypt
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      usersService.findByEmail.mockResolvedValue({ email: 'test@test.com', passwordHash: 'hash', id: 'uuid' });
      jwtService.sign.mockReturnValue('someToken');

      const result = await authService.login({ email: 'test@test.com', password: 'password123' });
      expect(jwtService.sign).toHaveBeenCalledWith({ email: 'test@test.com', sub: 'uuid' });
      expect(result).toEqual({ accessToken: 'someToken' });
    });

    it('throws UnauthorizedException for invalid credentials', async () => {
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);
      usersService.findByEmail.mockResolvedValue({ email: 'test@test.com', passwordHash: 'hash', id: 'uuid' });

      await expect(authService.login({ email: 'test@test.com', password: 'wrongpassword' }))
        .rejects
        .toThrow(UnauthorizedException);
    });
  });
});
