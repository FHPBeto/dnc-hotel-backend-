import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface UsuarioLogado {
  id: number;
  email: string;
  nome: string;
}

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): UsuarioLogado => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

