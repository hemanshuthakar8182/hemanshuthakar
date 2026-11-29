<template>
  <div class="project-card reveal">
    <div class="project-card-inner glass">
      <!-- Animated Background Glow -->
      <div class="card-glow"></div>
      
      <div class="project-content">
        <!-- Project Header -->
        <div class="project-header">
          <div class="title-area">
            <div class="number-box">
              <span class="project-number">{{ displayNumber }}</span>
            </div>
            <div class="title-group">
              <h3 class="project-title">{{ project.title }}</h3>
              <div class="project-meta">
                <span class="meta-item company">
                  <i class="fas fa-building"></i> {{ project.company }}
                </span>
                <span class="meta-divider"></span>
                <span class="meta-item type">
                  <i :class="project.type === 'Academic' ? 'fas fa-graduation-cap' : 'fas fa-briefcase'"></i>
                  {{ project.type }}
                </span>
              </div>
            </div>
          </div>
          
          <div class="project-links">
            <button
              v-if="project.caseStudy"
              type="button"
              class="link-circle case-study-btn"
              @click="openCaseStudy"
              title="Architecture & Case Study"
            >
              <i class="fas fa-sitemap"></i> <span class="demo-text">Case Study</span>
            </button>
            <a v-if="project.github !== '#'" :href="project.github" target="_blank" class="link-circle" title="View Source">
              <i class="fab fa-github"></i>
            </a>
            <a v-if="project.demo !== '#'" :href="project.demo" target="_blank" class="link-circle demo-link" title="Live Demo">
              <i class="fas fa-external-link-alt"></i> <span class="demo-text">View Live</span>
            </a>
          </div>
        </div>

        <!-- Optional Screenshot Preview Frame -->
        <div v-if="project.image && !imageFailed" class="preview-frame">
          <div class="preview-bar">
            <div class="preview-dots">
              <span></span><span></span><span></span>
            </div>
            <span class="preview-url">{{ project.demo !== '#' ? project.demo : project.title }}</span>
          </div>
          <img
            :src="project.image"
            :alt="project.title + ' preview'"
            class="preview-img"
            loading="lazy"
            @error="imageFailed = true"
          />
        </div>

        <!-- Project Main Body -->
        <div class="project-body">
          <div class="tech-sidebar">
            <h4 class="sidebar-label">Technologies</h4>
            <div class="tech-grid">
              <span v-for="tag in project.tags" :key="tag" class="tech-pill">
                <img v-if="getTechIcon(tag)" :src="getTechIcon(tag)" :alt="tag" class="tech-icon" :class="{'invert-icon': needsInversion(tag)}" />
                {{ tag }}
              </span>
            </div>
          </div>

          <div class="description-area">
            <ul class="project-points">
              <li v-for="point in project.points" :key="point">
                {{ point }}
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <!-- Footer Action Hint -->
      <div class="card-footer-bar"></div>
    </div>

    <!-- Case Study Modal -->
    <Teleport to="body">
      <transition name="cs-fade">
        <div v-if="showCaseStudy && project.caseStudy" class="cs-backdrop" @click.self="closeCaseStudy">
          <div class="cs-modal glass" role="dialog" aria-modal="true" :aria-label="project.title + ' Case Study'">
            <div class="cs-header">
              <div>
                <div class="cs-meta-row">
                  <span class="cs-company"><i class="fas fa-building"></i> {{ project.company }}</span>
                  <span class="cs-type-badge">{{ project.type }}</span>
                </div>
                <h3 class="cs-title">{{ project.title }}</h3>
              </div>
              <button type="button" class="cs-close glass" @click="closeCaseStudy" aria-label="Close Case Study">
                <i class="fas fa-times"></i>
              </button>
            </div>

            <div class="cs-body">
              <div class="cs-section">
                <h4><i class="fas fa-bullseye"></i> Challenge &amp; Objective</h4>
                <p>{{ project.caseStudy.challenge }}</p>
              </div>
              <div class="cs-section">
                <h4><i class="fas fa-layer-group"></i> Architecture &amp; Ownership</h4>
                <p>{{ project.caseStudy.architecture }}</p>
              </div>
              <div class="cs-section">
                <h4><i class="fas fa-chart-line"></i> Outcome &amp; Impact</h4>
                <p>{{ project.caseStudy.outcome }}</p>
              </div>
              <div class="cs-tags-wrap">
                <span v-for="tag in project.tags" :key="tag" class="tech-pill">
                  <img v-if="getTechIcon(tag)" :src="getTechIcon(tag)" :alt="tag" class="tech-icon" :class="{'invert-icon': needsInversion(tag)}" />
                  {{ tag }}
                </span>
              </div>
            </div>

            <div class="cs-footer" v-if="project.demo !== '#'">
              <a :href="project.demo" target="_blank" class="btn btn-primary btn-sm">
                <i class="fas fa-external-link-alt"></i> Visit Live Application
              </a>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  project: Object,
  displayIndex: {
    type: Number,
    default: null
  }
})

const showCaseStudy = ref(false)
const imageFailed = ref(false)
const openCaseStudy = () => { showCaseStudy.value = true }
const closeCaseStudy = () => { showCaseStudy.value = false }

const onKeyDown = (e) => {
  if (e.key === 'Escape' && showCaseStudy.value) closeCaseStudy()
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))

const displayNumber = computed(() => {
  const num = props.displayIndex !== null ? props.displayIndex : (props.project.id || 1)
  return num < 10 ? `0${num}` : num
})

const getTechIcon = (tagName) => {
  const iconMap = {
    'React JS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    'Angular': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg',
    'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    'JS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    'Bootstrap': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg',
    'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
    'PHP (REST API)': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
    'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
    'ASP.NET C# API': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
    'ASP.NET': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
    'SQL Server': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg',
  }
  return iconMap[tagName] || ''
}

const needsInversion = (tag) => {
  const needsInvertList = ['Next JS', 'Express JS']
  return needsInvertList.includes(tag)
}
</script>

<style scoped>
.project-card {
  width: 100%;
  margin-bottom: 50px;
}

.project-card-inner {
  position: relative;
  border-radius: 28px;
  background: rgba(13, 22, 34, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  overflow: hidden;
}

.project-card-inner:hover {
  transform: translateY(-8px) scale(1.008);
  border-color: rgba(var(--accent-rgb), 0.4);
  background: rgba(13, 22, 34, 0.65);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45),
              0 0 20px rgba(var(--accent-rgb), 0.12);
}

.card-glow {
  position: absolute;
  top: -50%;
  right: -20%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
  opacity: 0.03;
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.project-card-inner:hover .card-glow {
  opacity: 0.15;
  transform: translate(-10%, 10%);
}

.project-content {
  position: relative;
  z-index: 1;
  padding: 50px;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;
}

.title-area {
  display: flex;
  gap: 30px;
  align-items: center;
}

.number-box {
  width: 70px;
  height: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.4s ease;
}

.project-card-inner:hover .number-box {
  background: rgba(var(--accent-rgb), 0.1);
  border-color: rgba(var(--accent-rgb), 0.2);
  transform: rotate(-5deg);
}

.project-number {
  font-size: 32px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.2);
  font-family: 'Outfit', sans-serif;
  transition: all 0.4s ease;
}

.project-card-inner:hover .project-number {
  color: var(--accent);
  transform: scale(1.1);
}

.title-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.project-title {
  font-size: 36px;
  font-weight: 800;
  margin: 0;
  letter-spacing: -1px;
  color: #fff;
}

.project-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.meta-item {
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}

.company { color: var(--accent); }
.type { color: var(--text-secondary); opacity: 0.8; }

.meta-divider {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
}

@media (max-width: 480px) {
  .meta-divider { display: none; }
  .project-meta { gap: 6px; flex-direction: column; align-items: flex-start; }
}

.project-links {
  display: flex;
  gap: 12px;
}

.link-circle {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.04);
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.link-circle:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
  transform: translateY(-4px);
  box-shadow: 0 10px 20px var(--accent-glow);
}

.demo-link {
  width: auto;
  padding: 0 28px;
  gap: 10px;
  background: var(--accent);
  color: #fff;
  border: 1px solid var(--accent);
  border-radius: 50px;
}

.case-study-btn {
  width: auto;
  padding: 0 22px;
  gap: 8px;
  border-radius: 50px;
  cursor: pointer;
  font-family: inherit;
  color: var(--text-primary);
  background: rgba(59, 130, 246, 0.08);
  border-color: rgba(59, 130, 246, 0.25);
}

.case-study-btn:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.demo-link:hover {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(59, 130, 246, 0.4);
}

.demo-text {
  font-size: 14.5px;
  font-weight: 600;
  white-space: nowrap;
}

.preview-frame {
  margin-bottom: 34px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--border-white);
  background: rgba(8, 15, 24, 0.7);
}

.preview-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid var(--border-white);
}

.preview-dots {
  display: flex;
  gap: 6px;
}

.preview-dots span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
}

.preview-url {
  font-size: 12px;
  color: var(--text-secondary);
  font-family: 'Courier New', monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-img {
  width: 100%;
  max-height: 360px;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.project-card-inner:hover .preview-img {
  transform: scale(1.02);
}

.project-body {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 60px;
  position: relative;
}

.project-body::before {
  content: '';
  position: absolute;
  left: 310px; /* Aligned between sidebar and area */
  top: 10%;
  bottom: 0%;
  width: 1px;
  background: linear-gradient(to bottom, var(--accent), transparent);
  opacity: 0.1;
  transition: opacity 0.4s ease;
}

.project-card-inner:hover .project-body::before {
  opacity: 0.3;
}

.sidebar-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--text-secondary);
  margin-bottom: 20px;
  font-weight: 700;
}

.tech-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tech-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 100px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.tech-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.invert-icon {
  filter: invert(1) brightness(2);
}

.project-card-inner:hover .tech-pill {
  background: rgba(var(--accent-rgb), 0.05);
  border-color: rgba(var(--accent-rgb), 0.2);
  color: #fff;
}

.project-card-inner:hover .tech-icon {
  transform: scale(1.1);
}

.description-area {
  position: relative;
}

.project-points {
  list-style: none;
  padding: 0;
  margin: 0;
}

.project-points li {
  position: relative;
  padding-left: 28px;
  margin-bottom: 12px;
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-secondary);
  opacity: 0.9;
  text-align: left;
}

.project-points li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: 800;
  font-size: 18px;
  transition: transform 0.3s ease;
}

.project-card-inner:hover .project-points li::before {
  transform: translateX(4px);
}

.card-footer-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  opacity: 0.8;
}

.project-card-inner:hover .card-footer-bar {
  transform: scaleX(1);
}

@media (max-width: 1100px) {
  .project-body {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .project-body::before { display: none; }
}

@media (max-width: 768px) {
  .project-content { padding: 30px; }
  .project-header { flex-direction: column; gap: 20px; align-items: flex-start; }
  .title-area { align-items: flex-start; }
  .project-links { align-self: flex-start; width: 100%; display: flex; justify-content: stretch; }
  .demo-link { flex: 1; justify-content: center; }
  .project-title { font-size: 28px; }
  .number-box { width: 60px; height: 60px; border-radius: 14px; }
  .project-number { font-size: 24px; }
  .tech-sidebar { width: 100%; }
}

@media (max-width: 480px) {
  .project-card { margin-bottom: 30px; }
  .project-content { padding: 25px 20px; }
  .title-area { flex-direction: column; align-items: flex-start; gap: 15px; }
  .number-box { width: 50px; height: 50px; border-radius: 12px; }
  .project-number { font-size: 20px; }
  .project-title { font-size: 24px; }
  .project-links { width: 100%; display: flex; flex-direction: column; justify-content: stretch; gap: 12px; }
  .link-circle { width: 100%; height: 50px; justify-content: center; }
  .demo-link { flex: 1; justify-content: center; width: 100%; }
  .tech-grid { gap: 8px; }
  .tech-pill { padding: 8px 12px; font-size: 13px; }
  .project-body { gap: 24px; }
  .project-points li { font-size: 15px; padding-left: 22px; }
  .project-points li::before { font-size: 16px; }
}

/* Case Study Modal */
.cs-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(5, 10, 18, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.cs-modal {
  width: 100%;
  max-width: 720px;
  max-height: 88vh;
  overflow-y: auto;
  border-radius: 24px;
  background: var(--bg-start);
  border: 1px solid var(--border-white);
  padding: 34px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65);
}

.cs-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-white);
  margin-bottom: 24px;
}

.cs-meta-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.cs-company {
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
}

.cs-type-badge {
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 50px;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid var(--border-accent);
  color: var(--text-secondary);
}

.cs-title {
  font-size: 26px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
}

.cs-close {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-secondary);
  flex-shrink: 0;
}

.cs-close:hover {
  color: var(--text-primary);
  border-color: var(--accent);
}

.cs-body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cs-section {
  padding: 18px 20px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--border-white);
}

.cs-section h4 {
  font-size: 13.5px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--accent);
  margin: 0 0 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.cs-section p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 15px;
  line-height: 1.65;
}

.cs-tags-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 6px;
}

.cs-footer {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border-white);
  display: flex;
  justify-content: flex-end;
}

.cs-fade-enter-active,
.cs-fade-leave-active {
  transition: opacity 0.25s ease;
}
.cs-fade-enter-from,
.cs-fade-leave-to {
  opacity: 0;
}

@media (max-width: 600px) {
  .cs-modal { padding: 22px; }
  .cs-title { font-size: 21px; }
}
</style>
