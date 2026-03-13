import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class ReservaService {
  async criar(dados: {
    dataEntrada: string;
    dataSaida: string;
    hotelId: number;
    usuarioId: number;
  }) {
    const hotel = await prisma.hotel.findUnique({ where: { id: dados.hotelId } });
    if (!hotel) {
      throw new NotFoundException(`Hotel com ID ${dados.hotelId} não encontrado`);
    }

    const entrada = new Date(dados.dataEntrada);
    const saida = new Date(dados.dataSaida);
    if (saida <= entrada) {
      throw new BadRequestException('A data de saída deve ser posterior à data de entrada');
    }

    return await prisma.reserva.create({
      data: {
        dataEntrada: entrada,
        dataSaida: saida,
        usuarioId: dados.usuarioId,
        hotelId: dados.hotelId,
      },
      include: {
        hotel: { select: { id: true, nome: true, cidade: true, preco: true } },
        usuario: { select: { id: true, nome: true, email: true } },
      },
    });
  }

  async listarPorUsuario(usuarioId: number) {
    return await prisma.reserva.findMany({
      where: { usuarioId },
      include: {
        hotel: { select: { id: true, nome: true, cidade: true, estado: true, preco: true } },
      },
      orderBy: { dataEntrada: 'asc' },
    });
  }

  async deletar(id: number, usuarioId: number) {
    const reserva = await prisma.reserva.findUnique({ where: { id } });
    if (!reserva) {
      throw new NotFoundException(`Reserva com ID ${id} não encontrada`);
    }
    if (reserva.usuarioId !== usuarioId) {
      throw new NotFoundException(`Reserva com ID ${id} não encontrada`);
    }
    await prisma.reserva.delete({ where: { id } });
    return { mensagem: `Reserva ${id} cancelada com sucesso` };
  }
}
