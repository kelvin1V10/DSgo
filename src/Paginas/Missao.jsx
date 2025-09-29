import { useState } from "react";
import { missoes } from '../Dados/dadosMissao';
import { MissaoCard } from '../Componentes/MissaoCard';
import { MissaoModal } from '../Componentes/MissaoModal';

export function Missao() {
  const [missaoSelecionada, setMissaoSelecionada] = useState(null);
  const [missoesConcluidas, setMissoesConcluidas] = useState([]);

  const concluirMissao = (missao) => {
    // Adiciona no estado de missões concluídas
    setMissoesConcluidas((prev) => [...prev, missao.id]);
    setMissaoSelecionada(null); // fecha modal

    // ✅ Salva a figurinha no localStorage
    const inventarioAtual = JSON.parse(localStorage.getItem("inventario")) || [];
    if (!inventarioAtual.some(f => f.id === missao.id)) {
      inventarioAtual.push({
        id: missao.id,
        nome: missao.titulo,
        imagem: missao.imagem
      });
      localStorage.setItem("inventario", JSON.stringify(inventarioAtual));
    }
  };

  return (
    <section className='conteiner'>
      <h2>Missões</h2>
      <div className="missoes-grid">
        {missoes.map((m) => (
          <MissaoCard
            key={m.id} 
            missao={m}  
            onIniciarMissao={setMissaoSelecionada} 
            concluida={missoesConcluidas.includes(m.id)} 
          />
        ))}
      </div>

      {missaoSelecionada && (
        <MissaoModal 
          missao={missaoSelecionada} 
          onClose={() => setMissaoSelecionada(null)} 
          onConcluir={() => concluirMissao(missaoSelecionada)} 
        />
      )}
    </section>
  );
}
