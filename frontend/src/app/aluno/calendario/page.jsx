import TituloPagina from '@/src/components/TituloPagina';
import CalendarioAluno from './CalendarioAluno';

export const metadata = { title: 'Calendário · EduTrackPro' };

export default function CalendarioAlunoPage() {
  return (
    <>
      <TituloPagina titulo="Calendário" voltarPara="/aluno" voltarNome="Início" />
      <CalendarioAluno />
    </>
  );
}
