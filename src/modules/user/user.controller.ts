import { AuthService } from './auth.service';
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}
  @Get()
  index(@Query() query: User) {
    return this.userService.getUsers();
  }

  @Get("/:id")
  find(@Param("id") id: string | number) {
    return this.userService.getUserById(Number(id));
  }

  @Post()
  create(@Body() body: Partial<User>) {
    console.log("body", body)
    return this.userService.createUser(body);
  }

  @Patch("/:id")
  update(@Param("id") id: string | number, @Body() body: Partial<User>) {
    console.log("id", id, body)
    return this.userService.updateUser(Number(id), body);
  }

  @Delete("/:id")
  delete(@Param("id") id: string | number) {
    return this.userService.deleteUser(Number(id));
  }
}
