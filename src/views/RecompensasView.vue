<script setup>
import { computed, reactive, ref } from 'vue'
import { Plus, Search, Pencil, Trash2, Gift, Coins, PackageX, CircleCheck, Award, Infinity as InfinityIcon, Eye, EyeOff } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import ModalForm from '@/components/ModalForm.vue'
import { recompensas, resgatesRecentes, tiposRecompensa, temasRecompensa } from '@/services/recompensas'

// Tela visual: os dados vêm de services/recompensas.js (mockados, em memória)
const periodo = ref('30')
const busca = ref('')
const filtroTipo = ref('')
const modalAberto = ref(false)
const erro = ref('')

const filtradas = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  return recompensas.filter(
    (r) => r.titulo.toLowerCase().includes(termo) && (!filtroTipo.value || r.tipo === filtroTipo.value),
  )
})

// Cartões de total
const totais = computed(() => ({
  cadastradas: recompensas.length,
  ativas: recompensas.filter((r) => r.ativa).length,
  esgotadas: recompensas.filter((r) => r.estoque === 0).length,
  resgates: recompensas.reduce((soma, r) => soma + r.resgates, 0),
}))

// Formulário
const vazio = () => ({
  id: null, titulo: '', descricao: '', tipo: '', preco: '', nivelMinimo: '',
  ilimitado: false, estoque: '', emoji: '🎁', tema: 'verde', ativa: true,
})
const form = reactive(vazio())

function abrirNovo() {
  Object.assign(form, vazio())
  erro.value = ''
  modalAberto.value = true
}
function abrirEdicao(item) {
  Object.assign(form, {
    id: item.id,
    titulo: item.titulo,
    descricao: item.descricao || '',
    tipo: item.tipo,
    preco: item.preco,
    nivelMinimo: item.nivelMinimo,
    ilimitado: item.estoque === null,
    estoque: item.estoque ?? '',
    emoji: item.emoji,
    tema: item.tema,
    ativa: item.ativa,
  })
  erro.value = ''
  modalAberto.value = true
}
function mostrarTodas() {
  busca.value = ''
  filtroTipo.value = ''
  modalAberto.value = false
}

function salvar() {
  if (!form.ilimitado && !(Number(form.estoque) >= 0 && form.estoque !== '')) {
    erro.value = 'Informe o estoque ou marque como ilimitado.'
    return
  }
  const dados = {
    titulo: form.titulo.trim(),
    descricao: form.descricao.trim(),
    tipo: form.tipo,
    preco: Number(form.preco),
    nivelMinimo: Number(form.nivelMinimo),
    estoque: form.ilimitado ? null : Number(form.estoque),
    emoji: form.emoji || '🎁',
    tema: form.tema,
    ativa: form.ativa,
  }
  // TODO: chamar a API Administrativa (criar/atualizar)
  if (form.id) {
    Object.assign(recompensas.find((r) => r.id === form.id), dados)
  } else {
    recompensas.unshift({ id: Date.now(), resgates: 0, ...dados })
  }
  modalAberto.value = false
}

function excluir(item) {
  if (!window.confirm(`Excluir "${item.titulo}"?`)) return
  // TODO: chamar a API Administrativa (excluir)
  recompensas.splice(recompensas.indexOf(item), 1)
}
function alternarAtiva(item) {
  item.ativa = !item.ativa
}
function exportar() {
  // TODO: exportar relatório do período selecionado
  console.log('exportar recompensas', periodo.value)
}

const estoqueTexto = (r) => (r.estoque === null ? 'Ilimitado' : r.estoque === 0 ? 'Esgotado' : `${r.estoque} em estoque`)
const classeEstoque = (r) => (r.estoque === 0 ? 'chip--vermelho' : r.estoque !== null && r.estoque <= 5 ? 'chip--amarelo' : '')
const formatarData = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
const classeStatus = { Entregue: 'tag--verde', Pendente: 'tag--amarelo', Cancelado: 'tag--vermelho' }
</script>

<template>
  <div class="pn-pagina">
    <PageHeader
      v-model="periodo"
      titulo="Recompensas"
      descricao="Gerenciamento de cadastro, estoque e resgates de recompensas."
      @exportar="exportar"
    />

    <div class="pn-abas">
      <button type="button" class="pn-aba" :class="{ 'pn-aba--ativa': modalAberto }" @click="abrirNovo">
        <Plus :size="18" aria-hidden="true" />
        Cadastrar Recompensa
      </button>
      <button type="button" class="pn-aba" :class="{ 'pn-aba--ativa': !modalAberto }" @click="mostrarTodas">
        <Gift :size="18" aria-hidden="true" />
        Mostrar todas as Recompensas
      </button>
    </div>

    <div class="stats">
      <div class="pn-stat">
        <div class="pn-stat-topo">
          <span>Recompensas Cadastradas</span>
          <span class="pn-stat-icone"><Gift :size="18" aria-hidden="true" /></span>
        </div>
        <strong>{{ totais.cadastradas }}</strong>
      </div>
      <div class="pn-stat">
        <div class="pn-stat-topo">
          <span>Ativas na Loja</span>
          <span class="pn-stat-icone"><CircleCheck :size="18" aria-hidden="true" /></span>
        </div>
        <strong>{{ totais.ativas }}</strong>
      </div>
      <div class="pn-stat">
        <div class="pn-stat-topo">
          <span>Esgotadas</span>
          <span class="pn-stat-icone"><PackageX :size="18" aria-hidden="true" /></span>
        </div>
        <strong>{{ totais.esgotadas }}</strong>
      </div>
      <div class="pn-stat">
        <div class="pn-stat-topo">
          <span>Resgates Realizados</span>
          <span class="pn-stat-icone"><Award :size="18" aria-hidden="true" /></span>
        </div>
        <strong>{{ totais.resgates }}</strong>
      </div>
    </div>

    <h2 class="pn-secao-titulo">Buscar Recompensa</h2>
    <div class="filtros">
      <label class="pn-busca">
        <Search :size="18" aria-hidden="true" />
        <input v-model="busca" type="search" placeholder="Buscar pelo Título" aria-label="Buscar Recompensa" />
      </label>
      <div class="chips-filtro" role="group" aria-label="Filtrar por tipo">
        <button type="button" class="chip-filtro" :class="{ ativo: !filtroTipo }" @click="filtroTipo = ''">Todos</button>
        <button
          v-for="t in tiposRecompensa"
          :key="t"
          type="button"
          class="chip-filtro"
          :class="{ ativo: filtroTipo === t }"
          @click="filtroTipo = t"
        >
          {{ t }}
        </button>
      </div>
    </div>

    <p v-if="!filtradas.length" class="pn-vazio">Nenhuma recompensa encontrada.</p>

    <div v-else class="lista">
      <article v-for="item in filtradas" :key="item.id" class="card" :class="{ 'card--inativa': !item.ativa }">
        <div class="midia" :class="'tema-' + item.tema">
          <span class="midia-emoji" aria-hidden="true">{{ item.emoji }}</span>
          <span class="tipo">{{ item.tipo }}</span>
          <span class="situacao" :class="item.ativa ? 'situacao--ativa' : 'situacao--inativa'">
            {{ item.ativa ? 'Ativa' : 'Oculta' }}
          </span>
        </div>

        <div class="card-corpo">
          <h3>{{ item.titulo }}</h3>
          <p v-if="item.descricao" class="objetivo">{{ item.descricao }}</p>

          <div class="chips">
            <span class="chip chip--moeda"><Coins :size="12" aria-hidden="true" />{{ item.preco }} MC</span>
            <span class="chip"><Award :size="12" aria-hidden="true" />Nível {{ item.nivelMinimo }}+</span>
            <span class="chip" :class="classeEstoque(item)">
              <InfinityIcon v-if="item.estoque === null" :size="12" aria-hidden="true" />
              <PackageX v-else-if="item.estoque === 0" :size="12" aria-hidden="true" />
              {{ estoqueTexto(item) }}
            </span>
          </div>

          <p class="resgates-linha">{{ item.resgates }} resgates realizados</p>

          <div class="card-acoes">
            <button type="button" class="btn-editar" @click="abrirEdicao(item)">
              <Pencil :size="14" aria-hidden="true" />Editar
            </button>
            <button type="button" class="btn-visib" @click="alternarAtiva(item)">
              <component :is="item.ativa ? EyeOff : Eye" :size="14" aria-hidden="true" />
              {{ item.ativa ? 'Ocultar' : 'Ativar' }}
            </button>
            <button type="button" class="btn-excluir" @click="excluir(item)">
              <Trash2 :size="14" aria-hidden="true" />Excluir
            </button>
          </div>
        </div>
      </article>
    </div>

    <h2 class="pn-secao-titulo">Resgates Recentes</h2>
    <div class="tabela-wrap">
      <table class="tabela">
        <thead>
          <tr>
            <th>Usuário</th>
            <th>Recompensa</th>
            <th>Valor</th>
            <th>Data</th>
            <th>Código</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in resgatesRecentes" :key="r.id">
            <td class="forte">{{ r.usuario }}</td>
            <td>{{ r.recompensa }}</td>
            <td><span class="chip chip--moeda"><Coins :size="12" aria-hidden="true" />{{ r.preco }}</span></td>
            <td>{{ formatarData(r.data) }}</td>
            <td><code>{{ r.codigo }}</code></td>
            <td><span class="tag" :class="classeStatus[r.status]">{{ r.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <ModalForm
      :aberto="modalAberto"
      :titulo="form.id ? 'Editar Recompensa' : 'Nova Recompensa'"
      :descricao="form.id ? 'Altere os dados abaixo e salve.' : 'Preencha os dados abaixo para cadastrar uma nova recompensa.'"
      @cancelar="modalAberto = false"
      @salvar="salvar"
    >
      <p v-if="erro" class="msg-erro" role="alert">{{ erro }}</p>
      <label class="pn-campo">
        <span>Título</span>
        <input v-model="form.titulo" type="text" required maxlength="100" placeholder="Título da Recompensa" />
      </label>
      <label class="pn-campo">
        <span>Descrição (opcional)</span>
        <input v-model="form.descricao" type="text" placeholder="Uma breve descrição da recompensa" />
      </label>
      <div class="pn-grid-2">
        <label class="pn-campo">
          <span>Tipo</span>
          <select v-model="form.tipo" required>
            <option value="" disabled>Selecione...</option>
            <option v-for="t in tiposRecompensa" :key="t" :value="t">{{ t }}</option>
          </select>
        </label>
        <label class="pn-campo">
          <span>Preço (Moedas Verdes)</span>
          <input v-model.number="form.preco" type="number" min="1" step="1" required placeholder="Ex.: 150" />
        </label>
        <label class="pn-campo">
          <span>Nível mínimo</span>
          <input v-model.number="form.nivelMinimo" type="number" min="1" step="1" required placeholder="Ex.: 5" />
        </label>
        <label class="pn-campo">
          <span>Estoque</span>
          <input v-model.number="form.estoque" type="number" min="0" step="1" :disabled="form.ilimitado" placeholder="Ex.: 20" />
        </label>
        <label class="pn-campo">
          <span>Emoji</span>
          <input v-model="form.emoji" type="text" maxlength="4" placeholder="🎁" />
        </label>
        <label class="pn-campo">
          <span>Cor do cartão</span>
          <select v-model="form.tema">
            <option v-for="t in temasRecompensa" :key="t.valor" :value="t.valor">{{ t.nome }}</option>
          </select>
        </label>
      </div>
      <div class="opcoes-form">
        <label class="check"><input v-model="form.ilimitado" type="checkbox" />Estoque ilimitado</label>
        <label class="check"><input v-model="form.ativa" type="checkbox" />Visível na loja dos usuários</label>
      </div>
    </ModalForm>
  </div>
</template>

<style scoped>
.msg-erro {
  margin: 8px 0;
  padding: 8px 12px;
  border-radius: 8px;
  background: #fde8e8;
  color: #c62828;
  font-size: 13px;
}
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}
.filtros .pn-busca {
  margin-bottom: 0;
  flex: 1 1 280px;
}
.chips-filtro {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chip-filtro {
  height: 40px;
  padding: 0 16px;
  border: 1px solid #d5e6da;
  border-radius: 8px;
  background: #fff;
  color: #14301f;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.chip-filtro:hover { background: #f1faf3; }
.chip-filtro.ativo { border-color: #12a31b; background: #12a31b; color: #fff; }
.chip-filtro:focus-visible { outline: 3px solid #1fe05a; outline-offset: 2px; }

.lista {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: 24px;
}
.card {
  overflow: hidden;
  border: 1px solid #dfeae3;
  border-radius: 16px;
  background: #fff;
}
.card--inativa { opacity: 0.75; }

.midia {
  position: relative;
  display: grid;
  place-items: center;
  height: 120px;
}
.midia-emoji { font-size: 48px; line-height: 1; }
.tema-verde { background-image: linear-gradient(135deg, #bbf7d0, #4ade80); }
.tema-laranja { background-image: linear-gradient(135deg, #fed7aa, #fb923c); }
.tema-terra { background-image: linear-gradient(135deg, #d6c4a8, #8b6f4e); }
.tema-azul { background-image: linear-gradient(135deg, #bfdbfe, #60a5fa); }
.tipo, .situacao {
  position: absolute;
  top: 10px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
}
.tipo { left: 10px; background: rgba(255, 255, 255, 0.9); color: #14301f; }
.situacao { right: 10px; }
.situacao--ativa { background: #dff3e5; color: #1b7a34; }
.situacao--inativa { background: #e6e9e7; color: #5b6f62; }

.card-corpo { padding: 14px 14px 16px; }
h3 { margin: 0 0 2px; font-size: 17px; font-weight: 700; color: #14301f; }
.objetivo { margin: 0; font-size: 13px; color: #6b7f72; }

.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border: 1px solid #dfe5e1;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  color: #14301f;
}
.chip--moeda { color: #a8650a; }
.chip--amarelo { background: #fdf0cf; border-color: #f3dd9b; color: #8a5a00; }
.chip--vermelho { background: #fde2e2; border-color: #f5c2c2; color: #b3261e; }
.resgates-linha {
  margin: 10px 0 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #e4ece7;
  font-size: 12px;
  color: #6b7f72;
}

.card-acoes {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 8px;
  margin-top: 12px;
}
.card-acoes button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  border: 0;
  border-radius: 6px;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.15s;
}
.card-acoes button:hover { filter: brightness(0.95); }
.card-acoes button:focus-visible { outline: 3px solid #1fe05a; outline-offset: 2px; }
.btn-editar { background: #2e7d32; color: #fff; }
.btn-visib { background: #dff3e5; color: #1b7a34; }
.btn-excluir { background: #fde8e8; color: #c62828; }

/* Tabela de resgates */
.tag {
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
}
.tag--verde { background: #dff3e5; color: #1b7a34; }
.tag--amarelo { background: #fdf0cf; color: #8a5a00; }
.tag--vermelho { background: #fde2e2; color: #b3261e; }
.tabela-wrap {
  overflow-x: auto;
  border: 1px solid #dfeae3;
  border-radius: 16px;
  background: #fff;
}
.tabela { width: 100%; border-collapse: collapse; font-size: 14px; }
.tabela th {
  padding: 12px 16px;
  text-align: left;
  font-size: 12px;
  font-weight: 700;
  color: #5b6f62;
  white-space: nowrap;
  border-bottom: 1px solid #e4ece7;
  background: #f6fbf7;
}
.tabela td { padding: 12px 16px; white-space: nowrap; border-bottom: 1px solid #eef3ef; color: #14301f; }
.tabela tbody tr:last-child td { border-bottom: 0; }
.tabela .forte { font-weight: 600; }
.tabela code { font-size: 12px; color: #1b7a34; }

/* Modal */
.opcoes-form { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 2px 0 8px; }
.check { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #14301f; cursor: pointer; }
.check input { width: 16px; height: 16px; accent-color: #12a31b; }
:deep(.pn-campo input:disabled) { background: #f1f4f2; color: #8f9e95; cursor: not-allowed; }
</style>
