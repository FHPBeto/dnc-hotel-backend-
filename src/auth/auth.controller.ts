import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Fazer login e obter token JWT' })
  @ApiBody({
    schema: {
      example: {
        email: 'joao@email.com',
        senha: '123456',
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Login realizado com sucesso. Retorna access_token.' })
  @ApiResponse({ status: 401, description: 'Credenciais inválidas.' })
  login(@Body() body: { email: string; senha: string }) {
    return this.authService.login(body.email, body.senha);
  }
}
