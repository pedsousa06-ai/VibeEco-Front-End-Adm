<script setup>
import logo from '@/assets/vibeeco-logo.svg'
import '@/assets/painel.css'
import { House, Users, Target, Flag, BookOpen, Settings, Gift, Leaf, Search, Bell, LogOut, Menu, X } from 'lucide-vue-next'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { sair } from '@/services/auth'
import { preferencias } from '@/services/preferencias'

const router = useRouter()
const route = useRoute()

// Menu hambúrguer: a barra lateral é uma gaveta que abre pelo botão do topo
const menuAberto = ref(false)
watch(() => route.fullPath, () => (menuAberto.value = false))
function aoApertarTecla(e) {
  if (e.key === 'Escape') menuAberto.value = false
}
onMounted(() => window.addEventListener('keydown', aoApertarTecla))
onBeforeUnmount(() => window.removeEventListener('keydown', aoApertarTecla))
function deslogar() {
  sair()
  router.push({ name: 'login' })
}

const menu = [
  { nome: 'Início', to: '/painel', icone: House, exato: true },
  { nome: 'Usuários', to: '/usuarios', icone: Users },
  { nome: 'Missões', to: '/missoes', icone: Target },
  { nome: 'Desafios', to: '/desafios', icone: Flag },
  { nome: 'Conteúdo', to: '/conteudo', icone: BookOpen },
  { nome: 'Recompensas', to: '/recompensas', icone: Gift },
  { nome: 'Configurações', to: '/configuracoes', icone: Settings },
]
</script>

<template>
  <div class="admin">
    <header class="topo">
      <div class="topo-esquerda">
        <button
          type="button"
          class="botao-menu"
          aria-label="Abrir menu"
          aria-controls="menu-lateral"
          :aria-expanded="menuAberto"
          @click="menuAberto = true"
        >
          <Menu :size="22" aria-hidden="true" />
        </button>
        <router-link to="/painel" class="topo-logo" aria-label="VibeEco - Início">
          <img :src="logo" alt="VibeEco" />
        </router-link>
      </div>

      <div class="topo-busca">
        <label class="busca">
          <Search :size="18" aria-hidden="true" />
          <input type="search" placeholder="Buscar no painel" />
        </label>
        <button class="sino" type="button" aria-label="Notificações">
          <Bell :size="18" />
        </button>
      </div>
    </header>

    <div v-if="menuAberto" class="fundo-menu" @click="menuAberto = false"></div>

    <div class="corpo">
      <aside id="menu-lateral" class="lateral" :class="{ aberta: menuAberto }" aria-label="Menu lateral">
        <div class="workspace">
          <span class="workspace-icone"><Leaf :size="20" /></span>
          <div>
            <small>Workspace</small>
            <strong>{{ preferencias.workspace }}</strong>
          </div>
          <button type="button" class="fechar-menu" aria-label="Fechar menu" @click="menuAberto = false">
            <X :size="20" aria-hidden="true" />
          </button>
        </div>

        <nav class="menu" aria-label="Navegação principal">
          <router-link
            v-for="item in menu"
            :key="item.to"
            :to="item.to"
            class="menu-item"
            :exact-active-class="item.exato ? 'ativo' : ''"
            :active-class="item.exato ? '' : 'ativo'"
          >
            <component :is="item.icone" :size="20" aria-hidden="true" />
            <span>{{ item.nome }}</span>
          </router-link>
          <button type="button" class="menu-item sair" @click="deslogar">
            <LogOut :size="20" aria-hidden="true" />
            <span>Sair</span>
          </button>
        </nav>
      </aside>

      <main class="conteudo">
        <router-view :key="$route.path" />
      </main>
    </div>

    <footer class="rodape">Developers vibeEco</footer>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.admin {
  --verde-escuro: #1a3d2b;
  --verde-menu: #214a35;
  --verde-ativo: #1fa84a;
  --verde-texto: #1ba52f;
  --fundo: #eaf5ec;

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--fundo);
  color: #14301f;
}

/* Header */
.topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 88px;
  padding: 0 max(clamp(16px, 2.5vw, 32px), calc((100% - 1840px) / 2 + 32px)) 0 max(clamp(16px, 4vw, 56px), calc((100% - 1840px) / 2 + 56px));
  background: var(--verde-escuro);
}
.topo-logo img {
  display: block;
  height: 52px;
  width: auto;
}
.topo-busca {
  display: flex;
  align-items: stretch;
  width: 314px;
  max-width: 50vw;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  overflow: hidden;
}
.busca {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  color: #cfe5d6;
}
.busca input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: 14px;
  color: #fff;
}
.busca input::placeholder {
  color: #cfe5d6;
}
.busca:focus-within {
  box-shadow: inset 0 0 0 2px #1fe05a;
}
.sino {
  display: grid;
  place-items: center;
  width: 44px;
  border: 0;
  border-left: 1px solid rgba(255, 255, 255, 0.12);
  background: transparent;
  color: #1fe05a;
  cursor: pointer;
}
.sino:hover {
  background: rgba(255, 255, 255, 0.08);
}
.sino:focus-visible {
  outline: 2px solid #1fe05a;
  outline-offset: -2px;
}

/* Corpo */
.corpo {
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: clamp(24px, 3vw, 48px);
  width: 100%;
  max-width: 1840px; /* monitores largos: o painel não estica sem fim */
  margin-inline: auto;
  padding: 24px clamp(16px, 2.5vw, 32px) 24px clamp(16px, 2vw, 24px);
  box-sizing: border-box;
}

/* Menu lateral */
.lateral {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 60;
  width: min(280px, 86vw);
  padding: 20px;
  box-sizing: border-box;
  overflow-y: auto;
  border-radius: 0 24px 24px 0;
  background: var(--verde-escuro);
  transform: translateX(-100%);
  visibility: hidden;
  transition: transform 0.25s ease, visibility 0s linear 0.25s;
}
.lateral.aberta {
  transform: none;
  visibility: visible;
  transition: transform 0.25s ease;
  box-shadow: 8px 0 32px rgba(0, 0, 0, 0.35);
}
.fundo-menu {
  position: fixed;
  inset: 0;
  z-index: 55;
  background: rgba(6, 30, 16, 0.55);
}
.topo-esquerda {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}
.botao-menu,
.fechar-menu {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  cursor: pointer;
}
.botao-menu:hover,
.fechar-menu:hover {
  background: rgba(255, 255, 255, 0.14);
}
.botao-menu:focus-visible,
.fechar-menu:focus-visible {
  outline: 2px solid #1fe05a;
  outline-offset: 2px;
}
.fechar-menu {
  width: 36px;
  height: 36px;
  margin-left: auto;
}
.workspace {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  color: #fff;
}
.workspace-icone {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--verde-menu);
  color: #1fe05a;
}
.workspace small {
  display: block;
  font-size: 12px;
  color: #b9d3c2;
}
.workspace strong {
  font-size: 16px;
  font-weight: 600;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 48px;
  padding: 0 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.15s;
}
.menu-item:hover {
  background: rgba(255, 255, 255, 0.09);
}
.menu-item:focus-visible {
  outline: 2px solid #1fe05a;
  outline-offset: 2px;
}
.sair {
  width: 100%;
  margin-top: 16px;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}
.menu-item.ativo {
  border-color: var(--verde-ativo);
  background: var(--verde-ativo);
  font-weight: 700;
}

.conteudo {
  flex: 1;
  min-width: 0;
}

/* Rodapé */
.rodape {
  display: grid;
  place-items: center;
  height: 72px;
  background: var(--verde-escuro);
  color: #b9d3c2;
  font-size: 14px;
  font-weight: 600;
}

@media (max-width: 900px) {
  .topo {
    padding: 0 16px;
  }
  .topo-logo img {
    height: 40px;
  }
  .corpo {
    padding: 16px;
  }
  .conteudo {
    width: 100%;
  }
}
@media (max-width: 520px) {
  .topo {
    height: 72px;
    gap: 10px;
  }
  .topo-logo img {
    height: 32px;
  }
  .topo-busca {
    max-width: 58vw;
  }
  .rodape {
    padding: 0 12px;
    text-align: center;
  }
}
</style>