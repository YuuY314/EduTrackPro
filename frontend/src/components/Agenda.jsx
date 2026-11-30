import { detalheEvento, formatarData } from '@/src/lib/calendario';

// Lista de datas do calendário (tabela calendario_eventos), no mesmo formato
// das "Próximas datas" do calendário do admin.
// eventos: já normalizados por normalizarEventos (lib/calendario.js)
//          null = não foi possível carregar
export default function Agenda({ eventos, vazio = 'Nenhuma data marcada.' }) {
  if (eventos === null) {
    return <p className="dica">Não foi possível carregar o calendário. Recarregue a página.</p>;
  }
  if (eventos.length === 0) {
    return <p className="dica">{vazio}</p>;
  }

  const ordenados = [...eventos].sort((a, b) => a.data.localeCompare(b.data));

  return ordenados.map((evento) => {
    const { diaMes, semana } = formatarData(evento.data);
    const detalhe = detalheEvento(evento);
    return (
      <div className="evento" key={evento.id}>
        <time dateTime={evento.data}>
          {diaMes}
          <small>{semana}</small>
        </time>
        <div>
          <strong>{evento.tipo}</strong>
          {detalhe && <p>{detalhe}</p>}
        </div>
      </div>
    );
  });
}
