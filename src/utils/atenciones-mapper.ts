import { Atencion } from '../dto/atencion';
import { AtencionApi } from '../dto/atencion-api';

export class AtencionesMapper {

  public toAtencion(atencionApi: AtencionApi): Atencion {
    const atencion = new Atencion();

    atencion.id = atencionApi?.id;
    atencion.paciente = this.formatNombre(atencionApi?.pacienteNombre, atencionApi?.pacienteApellido);
    atencion.medico = this.formatNombre(atencionApi?.medicoNombre, atencionApi?.medicoApellido);
    atencion.especialidad = atencionApi?.especialidad?.toLowerCase();
    atencion.fechaHora = this.formatFechaHora(atencionApi?.fechaHora);
    atencion.prevision = atencionApi?.prevision;
    atencion.copago = this.calcularCopago(atencionApi?.valorConsulta, atencionApi?.prevision);
    atencion.estado = atencionApi?.estado;

    return atencion;
  }

  private formatFechaHora(fechaHora: string): string {
    if (!fechaHora) {
      return '';
    }

    const fecha = new Date(fechaHora);
    if (Number.isNaN(fecha.getTime())) {
      return fechaHora;
    }

    const dia = String(fecha.getUTCDate()).padStart(2, '0');
    const mes = String(fecha.getUTCMonth() + 1).padStart(2, '0');
    const anio = fecha.getUTCFullYear();
    const horas = String(fecha.getUTCHours()).padStart(2, '0');
    const minutos = String(fecha.getUTCMinutes()).padStart(2, '0');

    return `${dia}/${mes}/${anio} ${horas}:${minutos}`;
  }

  private formatNombre(nombre: string, apellido: string): string {
    if (!nombre || !apellido) {
      return '';
    }
    return `${nombre.charAt(0)}. ${apellido}`;
  }

  private calcularCopago(valorConsulta: number, prevision: string): number {
    if (!valorConsulta || !prevision) {
      return 0;
    }

    switch (prevision.toUpperCase()) {
      case 'FONASA':
        return valorConsulta * 0.2;
      case 'ISAPRE':
        return valorConsulta * 0.3;
      case 'PARTICULAR':
        return valorConsulta * 1.0;
      default:
        return valorConsulta;
    }
  }
}
