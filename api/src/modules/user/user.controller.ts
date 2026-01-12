import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUserDto } from 'src/modules/user/dtos/create-user-dto';
import { UserService } from 'src/modules/user/user.service';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiCreatedResponse({
    type: CreateUserDto,
    description: 'User successfully created',
  })
  @ApiBadRequestResponse({
    description: 'Invalid input or email already exists',
  })
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }

  @ApiOkResponse({
    type: [CreateUserDto],
    description: 'List of users for a team',
  })
  @ApiBadRequestResponse({ description: 'Invalid teamId query' })
  @Get()
  findByTeam(@Query('teamId') teamId: string) {
    return this.userService.findByTeam(Number(teamId));
  }
}
