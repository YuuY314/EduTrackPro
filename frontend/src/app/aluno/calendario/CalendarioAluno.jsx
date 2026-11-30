'use client';

import { useEffect, useState } from 'react';
import Agenda from '@/src/components/Agenda';
import CalendarioGrade from '@/src/components/CalendarioGrade';
import LoadingTips from '@/src/components/LoadingTips';
import { api } from '@/src/lib/api';
import { eventosConfirmados, formatarData, hojeISO, normalizarEventos } from '@/src/lib/calendario';

// Calendário do aluno: mesma lógica do calendário do admin (Admin → Calendário),
// só que para leitura. Os dados vêm de GET /api/calendario (tabela calendario_eventos);
// para o aluno o backend já devolve só os eventos confirmados, gerais ou da turma dele.
export default function CalendarioAluno() {
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [data, setData] = useState(hojeISO);

  useEffect(() => {
    let ativo = true;
    api('/calendario')
      .then((res) => {
        if (ativo) setEventos(eventosConfirmados(normalizarEventos(res)));
      })
      .catch(() => {
        if (ativo) setErro(true);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  if (carregando) return <LoadingTips texto="Carregando o calendário..." />;

  const hoje = hojeISO();
  const doDia = eventos.filter((e) => e.data === data);
  const proximas = eventos.filter((e) => e.data >= hoje);
  const { diaMes, semana } = formatarData(data);

  return (
    <div className="calendario-layout">
      <div className="cartao cartao-conteudo">
        <h3>Mês</h3>
        <p className="dica">Clique em um dia para ver o que está marcado.</p>
        <CalendarioGrade
          eventos={eventos}
          selecionada={data}
          onSelecionar={setData}
          mostrarPendente={false}
        />
      </div>

      <div className="cartao cartao-conteudo">
        <h3>{data === hoje ? 'Hoje' : `${semana}, ${diaMes}`}</h3>
        <Agenda eventos={erro ? null : doDia} vazio="Nenhum evento neste dia." />

        <h3 className="calendario-subtitulo">Próximas datas</h3>
        <Agenda eventos={erro ? null : proximas} vazio="Nenhuma data marcada daqui para frente." />
      </div>
    </div>
  );
}
