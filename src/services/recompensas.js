import { reactive } from 'vue'

// TODO: trocar os dados mockados por chamadas à API Administrativa.
// Os dados abaixo espelham as recompensas mockadas do Front-end de Usuários
// (services/recompensas.js), com campos extras de gestão (ativa, resgates).
// `estoque: null` significa ilimitado.

export const tiposRecompensa = ['Produto', 'Desconto', 'Experiência']

export const temasRecompensa = [
  { valor: 'verde', nome: 'Verde' },
  { valor: 'laranja', nome: 'Laranja' },
  { valor: 'terra', nome: 'Terra' },
  { valor: 'azul', nome: 'Azul' },
]

export const recompensas = reactive([
  { id: 1, titulo: 'Garrafa Sustentável VibeEco', descricao: 'Garrafa reutilizável em aço inox com a marca VibeEco.', tipo: 'Produto', preco: 150, nivelMinimo: 5, estoque: 12, emoji: '🧴', tema: 'verde', ativa: true, resgates: 34 },
  { id: 2, titulo: 'Desconto em Loja Ecológica', descricao: 'Cupom de desconto para compras em lojas parceiras.', tipo: 'Desconto', preco: 200, nivelMinimo: 7, estoque: null, emoji: '🏷️', tema: 'laranja', ativa: true, resgates: 58 },
  { id: 3, titulo: 'Kit Sementes Orgânicas', descricao: 'Kit com sementes orgânicas para o cultivo em casa.', tipo: 'Produto', preco: 120, nivelMinimo: 4, estoque: 0, emoji: '🌱', tema: 'terra', ativa: true, resgates: 41 },
  { id: 4, titulo: 'Aula de Permacultura', descricao: 'Aula prática sobre cultivo sustentável com especialistas.', tipo: 'Experiência', preco: 250, nivelMinimo: 8, estoque: 5, emoji: '🌾', tema: 'azul', ativa: true, resgates: 15 },
  { id: 5, titulo: 'Planta Nativa + Entrega', descricao: 'Muda de planta nativa entregue no endereço do usuário.', tipo: 'Produto', preco: 180, nivelMinimo: 6, estoque: 8, emoji: '🪴', tema: 'verde', ativa: true, resgates: 22 },
  { id: 6, titulo: 'Kit de Adesivos Eco', descricao: 'Cartela de adesivos temáticos de sustentabilidade.', tipo: 'Produto', preco: 80, nivelMinimo: 1, estoque: 40, emoji: '✨', tema: 'laranja', ativa: false, resgates: 96 },
])

// Mais recente primeiro (mock do histórico de resgates dos usuários)
export const resgatesRecentes = reactive([
  { id: 1, usuario: 'Mariana Souza', recompensa: 'Kit de Adesivos Eco', preco: 80, data: '2026-12-07T16:20:00', codigo: 'VIBE-7K2M9Q', status: 'Entregue' },
  { id: 2, usuario: 'Carlos Henrique', recompensa: 'Garrafa Sustentável VibeEco', preco: 150, data: '2026-12-07T10:05:00', codigo: 'VIBE-4HT8WD', status: 'Pendente' },
  { id: 3, usuario: 'Ana Beatriz Lima', recompensa: 'Desconto em Loja Ecológica', preco: 200, data: '2026-12-06T19:40:00', codigo: 'VIBE-M3X9LP', status: 'Entregue' },
  { id: 4, usuario: 'Rafael Oliveira', recompensa: 'Aula de Permacultura', preco: 250, data: '2026-12-05T09:15:00', codigo: 'VIBE-Q6N2ZC', status: 'Pendente' },
  { id: 5, usuario: 'Juliana Alves', recompensa: 'Kit Sementes Orgânicas', preco: 120, data: '2026-12-04T14:50:00', codigo: 'VIBE-A8R5YK', status: 'Cancelado' },
])
