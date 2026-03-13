import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class HotelService {
  async criar(dados: {
    nome: string;
    cidade: string;
    estado: string;
    preco: number;
    descricao: string;
  }) {
    return await prisma.hotel.create({ data: dados });
  }

  async listarTodos() {
    return await prisma.hotel.findMany();
  }

  async buscarPorId(id: number) {
    const hotel = await prisma.hotel.findUnique({ where: { id } });
    if (!hotel) {
      throw new NotFoundException(`Hotel com ID ${id} não encontrado`);
    }
    return hotel;
  }

  async atualizar(
    id: number,
    dados: {
      nome?: string;
      cidade?: string;
      estado?: string;
      preco?: number;
      descricao?: string;
    },
  ) {
    await this.buscarPorId(id);
    return await prisma.hotel.update({ where: { id }, data: dados });
  }

  async deletar(id: number) {
    await this.buscarPorId(id);
    await prisma.hotel.delete({ where: { id } });
    return { mensagem: `Hotel ${id} deletado com sucesso` };
  }
}
