import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CriarUsuarioDto } from './criar-usuario.dto';

@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Post()
  criar(@Body() dados: CriarUsuarioDto) {
    return this.usuarioService.criar(dados);
  }

  @Get()
  listarTodos() {
    return this.usuarioService.listarTodos();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.usuarioService.buscarPorId(Number(id));
  }
}
