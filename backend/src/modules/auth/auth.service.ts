import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '@modules/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) { }

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    const { email, password, name, hometown, location } = registerDto;

    // Validate location is provided (CRITICAL for location-based features)
    if (!location) {
      throw new BadRequestException('Location (city/village) is required');
    }

    // Check if user already exists
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with role assignment
    const user = await this.usersService.create({
      email,
      name,
      password: hashedPassword,
      location, // Store location for filtering
      hometown,
      role: 'user', // Default role
      joinedCommunities: [],
      moderatedCommunities: [],
    });

    // Generate tokens
    const accessToken = this.jwtService.sign(
      { sub: user._id, email: user.email, name: user.name, location: user.location, role: user.role },
      {
        secret: this.configService.get('JWT_SECRET') || 'your-secret-key',
        expiresIn: '24h',
      },
    );

    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      hometown: user.hometown,
      accessToken,
    };
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const { email, password } = loginDto;

    // Find user by email
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Generate tokens
    const accessToken = this.jwtService.sign(
      {
        sub: user._id,
        email: user.email,
        name: user.name,
        location: user.location,
        role: user.role,
        joinedCommunities: user.joinedCommunities,
      },
      {
        secret: this.configService.get('JWT_SECRET') || 'your-secret-key',
        expiresIn: '24h',
      },
    );

    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      hometown: user.hometown,
      accessToken,
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  async getCurrentUser(userId: string) {
    return this.usersService.findById(userId);
  }
}
