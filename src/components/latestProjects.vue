<template>
  <section id="projects">
    <div class="container">
      <div class="text-center">
        <span class="section-tag">Portfolio</span>
        <h2 class="section-title">Latest Innovations.</h2>
      </div>

      <!-- Technology Filter Pills -->
      <div class="filter-bar">
        <button
          v-for="filter in filterOptions"
          :key="filter.value"
          class="filter-pill glass"
          :class="{ active: activeFilter === filter.value }"
          @click="activeFilter = filter.value"
        >
          {{ filter.label }}
        </button>
      </div>
      
      <div class="projects-flex">
        <ProjectCard 
          v-for="(project, index) in displayedProjects" 
          :key="project.id" 
          :project="project" 
          :displayIndex="index + 1"
        />
      </div>

      <div class="text-center" style="margin-top: 50px;">
        <button class="btn btn-primary" @click="$emit('view-all')">
          View All Projects ({{ projects.length }})
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import ProjectCard from './projectCard.vue'
import { projects } from '../data/projects.js'

defineEmits(['view-all'])

const activeFilter = ref('All')

const filterOptions = [
  { label: 'Featured', value: 'All' },
  { label: 'React JS', value: 'React JS' },
  { label: 'Angular', value: 'Angular' },
  { label: 'ASP.NET', value: 'ASP.NET' },
  { label: 'PHP', value: 'PHP' },
  { label: 'JavaScript', value: 'JavaScript' },
]

const matchesFilter = (project, filter) => {
  if (filter === 'JavaScript') {
    return project.tags.some(t => t === 'JavaScript' || t === 'JS')
  }
  return project.tags.some(t => t.toLowerCase().includes(filter.toLowerCase()))
}

const displayedProjects = computed(() => {
  if (activeFilter.value === 'All') {
    const targetIds = [8, 1, 2]
    return targetIds.map(id => projects.find(p => p.id === id)).filter(Boolean)
  }
  return projects.filter(p => matchesFilter(p, activeFilter.value))
})

watch(activeFilter, async () => {
  await nextTick()
  document.querySelectorAll('#projects .reveal').forEach(el => el.classList.add('visible'))
})
</script>

<style scoped>
.text-center { text-align: center; }

.filter-bar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 42px;
}

.filter-pill {
  padding: 9px 20px;
  border-radius: 50px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.25s ease;
}

.filter-pill:not(.active):hover {
  color: var(--text-primary);
  border-color: var(--border-accent);
  transform: translateY(-2px);
}

.filter-pill.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  box-shadow: 0 8px 20px var(--accent-glow);
}

.projects-flex {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

button.btn-primary {
  cursor: pointer;
  border: none;
  font-family: inherit;
  font-size: 15px;
}
</style>
