<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { entidades, formatear } from '../services/entidades.js'

const props = defineProps({ clave: { type: String, required: true } })
const entidad = computed(() => entidades[props.clave])
const registros = ref([])
const relacionadas = reactive({})
const cargando = ref(false)
const error = ref('')
const formVisible = ref(false)
const editandoId = ref(null)
const form = ref({})
const errores = ref({})
const toast = ref(null)
const busqueda = ref('')

const registrosFiltrados = computed(() => {
  const term = busqueda.value.trim().toLocaleLowerCase('es')
  if (!term) return registros.value
  return registros.value.filter(row => entidad.value.columnas.some(col => String(row[col.clave] ?? '').toLocaleLowerCase('es').includes(term)))
})

function avisar(texto, esError = false) {
  toast.value = { texto, esError }
  window.setTimeout(() => { toast.value = null }, 3500)
}

async function cargar() {
  cargando.value = true
  error.value = ''
  try {
    registros.value = await entidad.value.api.listar()
    for (const relation of entidad.value.relaciones) relacionadas[relation] = await entidades[relation].api.listar()
  } catch (e) {
    error.value = e.message
  } finally {
    cargando.value = false
  }
}

function abrirNuevo() {
  editandoId.value = null
  form.value = entidad.value.vacio()
  errores.value = {}
  formVisible.value = true
}

function abrirEditar(registro) {
  editandoId.value = registro.id
  form.value = entidad.value.desdeRegistro(registro)
  errores.value = {}
  formVisible.value = true
}

async function guardar() {
  const validation = entidad.value.validar(form.value)
  errores.value = validation.errores
  if (!validation.valido) return
  const data = entidad.value.limpiar(form.value)
  try {
    const isNew = editandoId.value === null
    if (isNew) await entidad.value.api.crear(data)
    else {
      if (props.clave === 'entradas') delete data.entra_producto_id
      await entidad.value.api.actualizar(editandoId.value, data)
    }
    formVisible.value = false
    avisar(isNew ? 'Registro creado correctamente.' : 'Registro actualizado correctamente.')
    await cargar()
  } catch (e) {
    avisar(e.message, true)
  }
}

async function eliminar(registro) {
  if (!window.confirm(`¿Deseas eliminar ${entidad.value.singular} #${registro.id}?`)) return
  try {
    await entidad.value.api.eliminar(registro.id)
    avisar('Registro eliminado correctamente.')
    await cargar()
  } catch (e) {
    avisar(e.message, true)
  }
}

onMounted(cargar)
</script>

<template>
  <section class="panel">
    <div class="panel-heading">
      <div>
        <span class="eyebrow">GESTIÓN DE INVENTARIO</span>
        <h2>{{ entidad.titulo }}</h2>
        <p class="subheading">Administra y consulta los registros del inventario.</p>
      </div>
      <button class="button button-primary" @click="abrirNuevo"><span>＋</span> Agregar {{ entidad.singular }}</button>
    </div>

    <div class="toolbar">
      <label class="search-box">
        <span aria-hidden="true">⌕</span>
        <input v-model="busqueda" type="search" :placeholder="`Buscar en ${entidad.titulo.toLowerCase()}...`" />
      </label>
      <button class="button button-light" :disabled="cargando" @click="cargar">↻ Actualizar</button>
    </div>

    <div v-if="error" class="notice notice-error"><strong>No se pudo cargar la información.</strong><span>{{ error }}</span><button class="button button-light" @click="cargar">Reintentar</button></div>
    <div v-else-if="cargando" class="loading"><span class="spinner"></span> Consultando la API...</div>
    <div v-else-if="registrosFiltrados.length" class="table-wrap">
      <table class="data-table">
        <thead><tr><th v-for="column in entidad.columnas" :key="column.clave">{{ column.titulo }}</th><th class="actions-heading">Acciones</th></tr></thead>
        <tbody>
          <tr v-for="record in registrosFiltrados" :key="record.id">
            <td v-for="column in entidad.columnas" :key="column.clave">
              <span v-if="column.formato === 'sino'" class="status-pill" :class="record[column.clave] ? 'status-on' : 'status-off'">{{ formatear(record[column.clave], column.formato) }}</span>
              <span v-else>{{ formatear(record[column.clave], column.formato) }}</span>
            </td>
            <td class="row-actions"><button class="icon-button edit" title="Editar" aria-label="Editar" @click="abrirEditar(record)">✎</button><button class="icon-button delete" title="Eliminar" aria-label="Eliminar" @click="eliminar(record)">⌫</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="empty-state"><div class="empty-icon">▤</div><h3>{{ busqueda ? 'No hay coincidencias' : 'Todavía no hay registros' }}</h3><p>{{ busqueda ? 'Prueba con otro término de búsqueda.' : 'Cuando agregues información aparecerá en esta tabla.' }}</p><button v-if="!busqueda" class="button button-primary" @click="abrirNuevo">Agregar {{ entidad.singular }}</button></div>
    <div class="panel-footer"><span>{{ registrosFiltrados.length }} registro(s)</span><span>Datos consultados desde la API Flask</span></div>
  </section>

  <div v-if="formVisible" class="modal-backdrop" @click.self="formVisible = false" @keydown.esc="formVisible = false">
    <form class="modal-card" @submit.prevent="guardar" novalidate>
      <div class="modal-heading"><div><span class="eyebrow">FORMULARIO</span><h3>{{ editandoId === null ? 'Agregar' : 'Editar' }} {{ entidad.singular }}</h3></div><button type="button" class="close-button" aria-label="Cerrar" @click="formVisible = false">×</button></div>
      <label v-for="field in entidad.campos" :key="field.nombre" class="form-field" :class="{ 'field-invalid': errores[field.nombre], 'checkbox-field': field.tipo === 'checkbox' }">
        <template v-if="field.tipo === 'checkbox'"><input v-model="form[field.nombre]" type="checkbox" /><span>{{ field.etiqueta }}</span></template>
        <template v-else>
          <span class="field-label">{{ field.etiqueta }} <b>*</b></span>
          <textarea v-if="field.tipo === 'textarea'" v-model="form[field.nombre]" rows="3" :placeholder="field.placeholder"></textarea>
          <select v-else-if="field.tipo === 'select'" v-model="form[field.nombre]" :disabled="field.soloCrear && editandoId !== null">
            <option value="">Selecciona una opción</option>
            <option v-for="option in relacionadas[field.origen] || []" :key="option.id" :value="option.id">{{ option[field.texto] }}</option>
          </select>
          <input v-else v-model="form[field.nombre]" :type="field.tipo" :step="field.step" :min="field.min" :placeholder="field.placeholder" />
          <small v-if="errores[field.nombre]" class="field-error">{{ errores[field.nombre] }}</small>
        </template>
      </label>
      <p class="required-note">* Campos obligatorios según la actividad.</p>
      <div class="modal-actions"><button type="button" class="button button-light" @click="formVisible = false">Cancelar</button><button type="submit" class="button button-primary">Guardar registro</button></div>
    </form>
  </div>

  <Transition name="toast"><div v-if="toast" class="toast-message" :class="toast.esError ? 'toast-error' : 'toast-success'"><span>{{ toast.esError ? '!' : '✓' }}</span>{{ toast.texto }}</div></Transition>
</template>
