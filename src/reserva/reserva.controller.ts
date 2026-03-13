import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ReservaService } from './reserva.service';
import { CriarReservaDto } from './criar-reserva.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('Reservas')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('reservas')
export class ReservaController {
  constructor(private readonly reservaService: ReservaService) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma reserva (requer autenticação)' })
  @ApiResponse({ status: 201, description: 'Reserva criada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Hotel não encontrado.' })
  @ApiResponse({ status: 400, description: 'Data de saída deve ser posterior à entrada.' })
  criar(@Body() dados: CriarReservaDto, @CurrentUser() usuario: any) {
    console.log(`Reserva criada por: ${usuario.nome} (ID: ${usuario.id})`);
    return this.reservaService.criar({ ...dados, usuarioId: usuario.id });
  }

  @Get()
  @ApiOperation({ summary: 'Listar minhas reservas (requer autenticação)' })
  @ApiResponse({ status: 200, description: 'Lista de reservas do usuário logado.' })
  listarMinhasReservas(@CurrentUser() usuario: any) {
    return this.reservaService.listarPorUsuario(usuario.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Cancelar reserva (requer autenticação)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Reserva cancelada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Reserva não encontrada.' })
  cancelar(@Param('id') id: string, @CurrentUser() usuario: any) {
    return this.reservaService.deletar(Number(id), usuario.id);
  }
}
