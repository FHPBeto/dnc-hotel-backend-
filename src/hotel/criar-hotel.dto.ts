import { IsString, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CriarHotelDto {
  @ApiProperty({ example: 'Hotel Copacabana Palace', description: 'Nome do hotel' })
  @IsString()
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  nome: string;

  @ApiProperty({ example: 'Rio de Janeiro', description: 'Cidade onde o hotel está localizado' })
  @IsString()
  @IsNotEmpty({ message: 'A cidade é obrigatória' })
  cidade: string;

  @ApiProperty({ example: 'RJ', description: 'Estado (sigla)' })
  @IsString()
  @IsNotEmpty({ message: 'O estado é obrigatório' })
  estado: string;

  @ApiProperty({ example: 850.00, description: 'Preço da diária em reais' })
  @IsNumber({}, { message: 'O preço deve ser um número' })
  @IsPositive({ message: 'O preço deve ser positivo' })
  preco: number;

  @ApiProperty({ example: 'Hotel de luxo com vista para o mar em Copacabana.', description: 'Descrição do hotel' })
  @IsString()
  @IsNotEmpty({ message: 'A descrição é obrigatória' })
  descricao: string;
}
