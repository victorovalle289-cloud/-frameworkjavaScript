<script setup>
import { ref } from 'vue'
import CrudPage from './components/CrudPage.vue'
import { entidades, listaEntidades } from './services/entidades.js'

const actual = ref('productos')
const icons = { productos: '▣', categorias: '▦', entradas: '⇩' }
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">I</div><div><strong>INVENTARIO</strong><small>SENA · ADSO</small></div></div>
      <div class="side-label">MENÚ PRINCIPAL</div>
      <nav class="side-nav" aria-label="Módulos de inventario">
        <button v-for="key in listaEntidades" :key="key" class="nav-item" :class="{ active: actual === key }" @click="actual = key"><span class="nav-icon">{{ icons[key] }}</span><span>{{ entidades[key].titulo }}</span><span v-if="actual === key" class="active-dot"></span></button>
      </nav>
      <div class="sidebar-bottom"><div class="api-indicator"><span></span><div><strong>API Flask</strong><small>Conexión local</small></div></div><p>CRUD básico con framework de JavaScript</p></div>
    </aside>

    <div class="main-area">
      <header class="topbar"><div><span class="breadcrumb">Panel de control</span><span class="breadcrumb-separator">/</span><strong>{{ entidades[actual].titulo }}</strong></div><div class="topbar-right"><span class="framework-tag">VUE 3 + VITE</span><div class="avatar">AD</div></div></header>
      <main class="content"><div class="welcome"><div><span class="eyebrow">SISTEMA DE GESTIÓN</span><h1>Control de inventario</h1><p>Administra productos, categorías y entradas desde un solo lugar.</p></div><div class="date-chip">● &nbsp; Modo desarrollo</div></div>
        <div class="module-tabs"><button v-for="key in listaEntidades" :key="key" :class="{ selected: actual === key }" @click="actual = key">{{ entidades[key].titulo }}</button></div>
        <CrudPage :key="actual" :clave="actual" />
        <footer class="page-footer"><span>Proyecto académico · Tecnólogo en Análisis y Desarrollo de Software</span><span>SENA · 2026</span></footer>
      </main>
    </div>
  </div>
</template>
