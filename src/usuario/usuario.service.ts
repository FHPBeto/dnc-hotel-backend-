import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

@Injectable()
export class UsuarioService {
  async criar(dados: { nome: string; email: string; senha: string }) {
    // Verifica se o e-mail já está cadastrado
    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email: dados.email },
    });

    if (usuarioExistente) {
      throw new ConflictException('Este e-mail já está cadastrado');
    }

    // Criptografa a senha antes de salvar
    const senhaCriptografada = await bcrypt.hash(dados.senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome: dados.nome,
        email: dados.email,
        senha: senhaCriptografada,
      },
    });

    // Remove a senha da resposta
    const { senha, ...usuarioSemSenha } = usuario;
    return usuarioSemSenha;
  }

  async listarTodos() {
    const usuarios = await prisma.usuario.findMany();
    // Remove a senha de todos os usuários
    return usuarios.map(({ senha, ...usuario }) => usuario);
  }

  async buscarPorId(id: number) {
    const usuario = await prisma.usuario.findUnique({ where: { id } });
    if (!usuario) {
      throw new NotFoundException(`Usuário com ID ${id} não encontrado`);
    }
    const { senha, ...usuarioSemSenha } = usuario;
    return usuarioSemSenha;
  }
}
