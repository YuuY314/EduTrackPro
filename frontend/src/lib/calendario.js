// =====================================================================
// lib/calendario.js - funções do calendário usadas por admin, professor e aluno
//
// Antes este arquivo também tinha o hook useCalendario(), que guardava os
// eventos no localStorage a partir da lista fixa "agenda" de lib/dados.js.
// Era a lógica antiga (de antes da tabela calendario_eventos) e ninguém mais
// usava, então foi removida: hoje TODAS as telas leem GET /api/calendario.
// =====================================================================

const DIAS_CURTOS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function hojeISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function formatarData(dataISO) {
  const [a, m, d] = dataISO.split('-').map(Number);
  const data = new Date(a, m - 1, d);
  return {
    diaMes: `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}`,
    semana: DIAS_CURTOS[data.getDay()],
  };
}

// Normaliza o que vem de GET /api/calendario (data sempre AAAA-MM-DD e status em minúsculo).
// Estava dentro de admin/calendario/Calendario.jsx; veio para cá para o aluno usar a mesma regra.
export function normalizarEventos(res) {
  const lista = Array.isArray(res) ? res : res?.dados || [];
  return lista.map((e) => ({
    ...e,
    id: e.id_evento ?? e.id,
    data: e.data ? String(e.data).slice(0, 10) : '',
    status: String(e.status || 'confirmada').toLowerCase(),
  }));
}

// Só os eventos confirmados, em ordem de data (é o que aparece para o aluno)
export function eventosConfirmados(eventos) {
  return eventos
    .filter((e) => e.status === 'confirmada')
    .sort((a, b) => a.data.localeCompare(b.data));
}

// Linha de detalhe do evento: turma · descrição · professor que pediu
export function detalheEvento(ev) {
  return [
    ev.id_turma ? ev.turma : ev.id_professor ? 'Todas as turmas' : '',
    ev.descricao,
    ev.professor ? `Prof. ${ev.professor}` : '',
  ].filter(Boolean).join(' · ');
}

// ---- usadas no quadro "dia selecionado + próximas datas" (aluno, professor e admin) ----

// "Hoje" ou "Sex, 04/12"
export function tituloDoDia(dataISO) {
  if (dataISO === hojeISO()) return 'Hoje';
  const { diaMes, semana } = formatarData(dataISO);
  return `${semana}, ${diaMes}`;
}

// eventos marcados no dia clicado na grade
export function eventosDoDia(eventos, dataISO) {
  return eventos.filter((e) => e.data === dataISO);
}

// eventos de hoje em diante (a lista já deve vir ordenada, como a de eventosConfirmados)
export function proximasDatas(eventos, limite) {
  const hoje = hojeISO();
  const lista = eventos.filter((e) => e.data >= hoje);
  return limite ? lista.slice(0, limite) : lista;
}
