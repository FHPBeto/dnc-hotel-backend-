import { IsDateString, IsInt, IsNotEmpty, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CriarReservaDto {
  @ApiProperty({ example: '2026-04-10', description: 'Data de entrada (YYYY-MM-DD)' })
  @IsDateString({}, { message: 'A data de entrada deve ser uma data válida (YYYY-MM-DD)' })
  @IsNotEmpty({ message: 'A data de entrada é obrigatória' })
  dataEntrada: string;

  @ApiProperty({ example: '2026-04-15', description: 'Data de saída (YYYY-MM-DD)' })
  @IsDateString({}, { message: 'A data de saída deve ser uma data válida (YYYY-MM-DD)' })
  @IsNotEmpty({ message: 'A data de saída é obrigatória' })
  dataSaida: string;

  @ApiProperty({ example: 1, description: 'ID do hotel a ser reservado' })
  @IsInt({ message: 'O ID do hotel deve ser um número inteiro' })
  @IsPositive({ message: 'O ID do hotel deve ser positivo' })
  hotelId: number;
}
