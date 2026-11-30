'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Agenda from '@/src/components/Agenda';
import { api } from '@/src/lib/api';
import { eventosConfirmados, normalizarEventos, proximasDatas } from '@/src/lib/calendario';

// Cartão "Agenda" das telas iniciais do professor e do admin.
// Mesma lógica da Agenda do aluno: só eventos confirmados de calendario_eventos,
// de hoje em diante, as 5 primeiras, com link para o calendário completo.
// contarPendentes: no admin, mostra quantas solicitações de professores esperam aprovação.
export default function AgendaPainel({ href, contarPendentes = false }) {
  const [eventos, setEventos] = useState(undefined); // undefined = carregando, null = erro
  const [pendentes, setPendentes] = useState(0);

  useEffect(() => {
    let ativo = true;
    api('/calendario')
      .then((res) => {
        if (!ativo) return;
        const todos = normalizarEventos(res);
        setEventos(proximasDatas(eventosConfirmados(todos), 5));
        setPendentes(todos.filter((e) => e.status === 'pendente').length);
      })
      .catch(() => {
        if (ativo) setEventos(null);
      });
    return () => {
      ativo = false;
    };
  }, []);

  return (
    <div className="cartao cartao-conteudo agenda-painel">
      <h3>Agenda</h3>
      {contarPendentes && pendentes > 0 && (
        <p className="agenda-pendentes">
          <Link href={href}>
            {pendentes === 1
              ? '1 solicitação de professor aguardando aprovação'
              : `${pendentes} solicitações de professores aguardando aprovação`}
          </Link>
        </p>
      )}
      {eventos === undefined ? (
        <p className="dica">Carregando agenda...</p>
      ) : (
        <Agenda eventos={eventos} vazio="Nenhuma data marcada daqui para frente." />
      )}
      <Link className="agenda-ver-calendario" href={href}>
        Ver calendário completo
      </Link>
    </div>
  );
}
