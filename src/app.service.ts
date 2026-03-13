import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getBoasVindas(): string {
    return 'Bem-vindo à API DNC Hotel!';
  }
}
