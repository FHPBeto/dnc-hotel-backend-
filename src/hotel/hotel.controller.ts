import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { HotelService } from './hotel.service';
import { CriarHotelDto } from './criar-hotel.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('Hotéis')
@Controller('hoteis')
export class HotelController {
  constructor(private readonly hotelService: HotelService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Criar um novo hotel (requer autenticação)' })
  @ApiResponse({ status: 201, description: 'Hotel criado com sucesso.' })
  criar(@Body() dados: CriarHotelDto, @CurrentUser() usuario: any) {
    console.log(`Hotel criado por: ${usuario.nome} (ID: ${usuario.id})`);
    return this.hotelService.criar(dados);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os hotéis (público)' })
  @ApiResponse({ status: 200, description: 'Lista de hotéis retornada com sucesso.' })
  listarTodos() {
    return this.hotelService.listarTodos();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar hotel por ID (público)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Hotel encontrado.' })
  @ApiResponse({ status: 404, description: 'Hotel não encontrado.' })
  buscarPorId(@Param('id') id: string) {
    return this.hotelService.buscarPorId(Number(id));
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Atualizar hotel (requer autenticação)' })
  @ApiParam({ name: 'id', example: 1 })
  atualizar(@Param('id') id: string, @Body() dados: CriarHotelDto, @CurrentUser() usuario: any) {
    console.log(`Hotel ${id} atualizado por: ${usuario.nome}`);
    return this.hotelService.atualizar(Number(id), dados);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Deletar hotel (requer autenticação)' })
  @ApiParam({ name: 'id', example: 1 })
  deletar(@Param('id') id: string, @CurrentUser() usuario: any) {
    console.log(`Hotel ${id} deletado por: ${usuario.nome}`);
    return this.hotelService.deletar(Number(id));
  }
}
