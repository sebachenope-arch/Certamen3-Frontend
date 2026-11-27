import { AtencionesMapper } from './atenciones-mapper';
import { AtencionApi } from '../dto/atencion-api';

describe('AtencionesMapper', () => {
  let mapper: AtencionesMapper;

  beforeEach(() => {
    mapper = new AtencionesMapper();
  });

  it('should be defined', () => {
    expect(mapper).toBeDefined();
  });

  it('should format patient name as initial + surname', () => {
    const api = new AtencionApi();
    api.id = 'AT-101';
    api.pacienteNombre = 'Constanza';
    api.pacienteApellido = 'Valenzuela';
    api.medicoNombre = 'Roberto';
    api.medicoApellido = 'Munoz';
    api.especialidad = 'CARDIOLOGIA';
    api.fechaHora = '2026-12-01T09:30:00Z';
    api.prevision = 'FONASA';
    api.valorConsulta = 45000;
    api.estado = 'CONFIRMADA';
    api.boxAtencion = 'Box 304 - Piso 3';
    api.observacionesInternas = 'Paciente con antecedentes de hipertensión arterial';
    api.sucursal = 'Clínica Viña del Mar';
    api.codigoArancelario = 'CARD-01-FON';
    api.pacienteRut = '19876543-2';

    const result = mapper.toAtencion(api);

    expect(result.paciente).toBe('C. Valenzuela');
    expect(result.medico).toBe('R. Munoz');
  });

  it('should normalize specialty to lowercase', () => {
    const api = new AtencionApi();
    api.id = 'AT-101';
    api.pacienteNombre = 'Constanza';
    api.pacienteApellido = 'Valenzuela';
    api.medicoNombre = 'Roberto';
    api.medicoApellido = 'Munoz';
    api.especialidad = 'CARDIOLOGIA';
    api.fechaHora = '2026-12-01T09:30:00Z';
    api.prevision = 'FONASA';
    api.valorConsulta = 45000;
    api.estado = 'CONFIRMADA';
    api.boxAtencion = 'Box 304 - Piso 3';
    api.observacionesInternas = 'Obs';
    api.sucursal = 'Sede';
    api.codigoArancelario = 'ARA-001';
    api.pacienteRut = '19876543-2';

    const result = mapper.toAtencion(api);

    expect(result.especialidad).toBe('cardiologia');
  });

  it('should format fechaHora to DD/MM/YYYY HH:mm', () => {
    const api = new AtencionApi();
    api.id = 'AT-101';
    api.pacienteNombre = 'Constanza';
    api.pacienteApellido = 'Valenzuela';
    api.medicoNombre = 'Roberto';
    api.medicoApellido = 'Munoz';
    api.especialidad = 'CARDIOLOGIA';
    api.fechaHora = '2026-12-01T09:30:00Z';
    api.prevision = 'FONASA';
    api.valorConsulta = 45000;
    api.estado = 'CONFIRMADA';
    api.boxAtencion = 'Box 304 - Piso 3';
    api.observacionesInternas = 'Obs';
    api.sucursal = 'Sede';
    api.codigoArancelario = 'ARA-001';
    api.pacienteRut = '19876543-2';

    const result = mapper.toAtencion(api);

    expect(result.fechaHora).toBe('01/12/2026 09:30');
  });

  it('should calculate copago as 20% for FONASA', () => {
    const api = new AtencionApi();
    api.id = 'AT-101';
    api.pacienteNombre = 'A';
    api.pacienteApellido = 'B';
    api.medicoNombre = 'C';
    api.medicoApellido = 'D';
    api.especialidad = 'X';
    api.fechaHora = '';
    api.prevision = 'FONASA';
    api.valorConsulta = 45000;
    api.estado = '';
    api.boxAtencion = '';
    api.observacionesInternas = '';
    api.sucursal = '';
    api.codigoArancelario = '';
    api.pacienteRut = '';

    const result = mapper.toAtencion(api);

    expect(result.copago).toBe(9000);
  });

  it('should calculate copago as 30% for ISAPRE', () => {
    const api = new AtencionApi();
    api.id = 'AT-102';
    api.pacienteNombre = 'A';
    api.pacienteApellido = 'B';
    api.medicoNombre = 'C';
    api.medicoApellido = 'D';
    api.especialidad = 'X';
    api.fechaHora = '';
    api.prevision = 'ISAPRE';
    api.valorConsulta = 60000;
    api.estado = '';
    api.boxAtencion = '';
    api.observacionesInternas = '';
    api.sucursal = '';
    api.codigoArancelario = '';
    api.pacienteRut = '';

    const result = mapper.toAtencion(api);

    expect(result.copago).toBe(18000);
  });

  it('should calculate copago as 100% for PARTICULAR', () => {
    const api = new AtencionApi();
    api.id = 'AT-103';
    api.pacienteNombre = 'A';
    api.pacienteApellido = 'B';
    api.medicoNombre = 'C';
    api.medicoApellido = 'D';
    api.especialidad = 'X';
    api.fechaHora = '';
    api.prevision = 'PARTICULAR';
    api.valorConsulta = 50000;
    api.estado = '';
    api.boxAtencion = '';
    api.observacionesInternas = '';
    api.sucursal = '';
    api.codigoArancelario = '';
    api.pacienteRut = '';

    const result = mapper.toAtencion(api);

    expect(result.copago).toBe(50000);
  });

  it('should discard sensitive fields (pacienteRut, boxAtencion, observacionesInternas, sucursal, codigoArancelario)', () => {
    const api = new AtencionApi();
    api.id = 'AT-101';
    api.pacienteRut = '19876543-2';
    api.pacienteNombre = 'Constanza';
    api.pacienteApellido = 'Valenzuela';
    api.medicoNombre = 'Roberto';
    api.medicoApellido = 'Munoz';
    api.especialidad = 'CARDIOLOGIA';
    api.fechaHora = '2026-12-01T09:30:00Z';
    api.prevision = 'FONASA';
    api.valorConsulta = 45000;
    api.estado = 'CONFIRMADA';
    api.boxAtencion = 'Box 304 - Piso 3';
    api.observacionesInternas = 'Datos confidenciales';
    api.sucursal = 'Clínica Viña del Mar';
    api.codigoArancelario = 'CARD-01-FON';

    const result = mapper.toAtencion(api);

    expect(result).not.toHaveProperty('pacienteRut');
    expect(result).not.toHaveProperty('boxAtencion');
    expect(result).not.toHaveProperty('observacionesInternas');
    expect(result).not.toHaveProperty('sucursal');
    expect(result).not.toHaveProperty('codigoArancelario');
    expect(result).not.toHaveProperty('valorConsulta');
  });
});
