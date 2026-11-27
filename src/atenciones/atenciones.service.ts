import {
  Injectable,
  HttpException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { AtencionApi } from '../dto/atencion-api';
import axios from 'axios';

@Injectable()
export class AtencionesService {

  private readonly baseUrl = 'http://localhost:3001/api/atenciones';

  async getAtenciones(): Promise<AtencionApi[]> {
    try {
      const response = await axios.get<AtencionApi[]>(this.baseUrl);
      return response.data;
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al obtener las atenciones desde el servicio externo',
      );
    }
  }

  async getAtencionById(id: string): Promise<AtencionApi> {
    try {
      const response = await axios.get<AtencionApi>(`${this.baseUrl}/${id}`);

      if (response.status === 404) {
        throw new NotFoundException('Atención no encontrada');
      }

      return response.data;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException('Atención no encontrada');
      }

      throw new InternalServerErrorException(
        'Error al obtener la atención desde el servicio externo',
      );
    }
  }
}
