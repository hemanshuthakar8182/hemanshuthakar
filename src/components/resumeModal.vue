<template>
  <Teleport to="body">
    <transition name="modal-fade">
      <div v-if="isOpen" class="resume-modal-backdrop" @click.self="close">
        <div class="resume-modal glass" role="dialog" aria-modal="true" aria-label="Resume Preview">
          <div class="modal-header">
            <div class="modal-title-group">
              <div class="modal-icon">
                <i class="fas fa-file-pdf"></i>
              </div>
              <div>
                <h3>Hemanshu Thakar — Resume</h3>
                <p>Full-Stack Developer · 2+ Years Experience</p>
              </div>
            </div>

            <div class="modal-actions">
              <a :href="resumeUrl" download="Hemanshu_Thakar_Resume.pdf" class="btn btn-primary btn-sm">
                <i class="fas fa-download"></i> Download PDF
              </a>
              <button type="button" class="close-btn glass" @click="close" aria-label="Close Preview">
                <i class="fas fa-times"></i>
              </button>
            </div>
          </div>

          <div class="modal-body">
            <iframe :src="resumeUrl + '#toolbar=0'" title="Hemanshu Thakar Resume PDF" class="pdf-frame"></iframe>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

defineProps({
  isOpen: Boolean
})

const emit = defineEmits(['close'])
const resumeUrl = '/Hemanshu_Thakar_Resume.pdf'

const close = () => emit('close')

const onKeyDown = (e) => {
  if (e.key === 'Escape') close()
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<style scoped>
.resume-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(5, 10, 18, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.resume-modal {
  width: 100%;
  max-width: 920px;
  height: 86vh;
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  background: var(--bg-start);
  border: 1px solid var(--border-white);
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 24px;
  border-bottom: 1px solid var(--border-white);
  flex-wrap: wrap;
}

.modal-title-group {
  display: flex;
  align-items: center;
  gap: 14px;
}

.modal-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(59, 130, 246, 0.14);
  border: 1px solid var(--border-accent);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.modal-title-group h3 {
  font-size: 17px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 2px;
}

.modal-title-group p {
  font-size: 12.5px;
  color: var(--text-secondary);
  margin: 0;
}

.modal-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-sm {
  padding: 9px 18px !important;
  font-size: 13px !important;
}

.close-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-secondary);
  font-size: 15px;
}

.close-btn:hover {
  color: var(--text-primary);
  border-color: var(--accent);
}

.modal-body {
  flex: 1;
  background: #1e293b;
}

.pdf-frame {
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

@media (max-width: 600px) {
  .resume-modal-backdrop { padding: 12px; }
  .resume-modal { height: 90vh; }
  .modal-header { padding: 14px 16px; }
}
</style>
