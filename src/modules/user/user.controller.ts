import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import type { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
import { RegisterUserDto } from './dto/register-user.dto';
import { ResendCodeDTO } from './dto/resend_code.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { verifyCodeDto } from './dto/verify-code.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Throttle({
    short: { limit: 1, ttl: 1000 }, // 1 req/sec
    medium: { limit: 3, ttl: 10000 }, // 3 req/10sec
    long: { limit: 5, ttl: 60000 }, // 5 req/min
  })
  @Post('/register-user')
  async registerUser(@Body() dto: RegisterUserDto, @Req() req: Request) {
    console.log('Forwarded:', req.headers['x-forwarded-for']);
    const user = await this.userService.registerUser(dto);
    return {
      statusCode: 201,
      message: 'User created successfully',
      data: user,
    };
  }

  @Post('/verify-code')
  async verifyCode(@Body() dto: verifyCodeDto) {
    const result = await this.userService.verifyCode(dto);
    return {
      statusCode: HttpStatus.OK,
      message: 'Your email verified successfully',
      data: result,
    };
  }

  @Post('/resend-verify-code')
  async resendCode(@Body() dto: ResendCodeDTO) {
    const result = await this.userService.resendRegisterVerifyCode(dto);
    return {
      statusCode: HttpStatus.OK,
      message: 'Verification code has been sent. Please check your email.',
      data: result,
    };
  }

  @Get('get-my-profile')
  @UseGuards(JwtAuthGuard)
  async getMyProfile(
    // @Req() req: Request,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const result = await this.userService.getMyProfile(
      currentUser as JwtDecodedUser,
    );
    return {
      message: 'Your profile data is retrieved successfully',
      data: result,
    };
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.userService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
