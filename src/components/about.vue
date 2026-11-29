<template>
  <section id="about" class="about-section">
    <!-- Background glow -->
    <div class="about-glow"></div>

    <div class="container">
      <!-- Header -->
      <div class="section-header reveal">
        <span class="section-tag">About Me</span>
        <h2 class="section-title">
          Passionate About <span class="gradient-text">Building</span> Great Software.
        </h2>
        <p class="section-sub">
          Full-Stack Developer with 2+ years of hands-on experience in React, Angular, ASP.NET Web APIs, and PHP
          — specializing in scalable web apps with clean architecture and great user experience.
        </p>
      </div>

      <!-- Stats Cards -->
      <div ref="statsGridRef" class="stats-grid reveal">
        <div v-for="stat in animatedStats" :key="stat.label" class="stat-card glass">
          <div class="stat-icon"><i :class="stat.icon"></i></div>
          <div class="stat-value">{{ stat.current }}{{ stat.suffix }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>

      <!-- Two Column: Strengths + Details -->
      <div class="about-body reveal">

        <!-- Core Strengths -->
        <div class="strengths-panel glass">
          <div class="panel-heading">
            <div class="panel-icon"><i class="fas fa-bolt"></i></div>
            <h3>Core Strengths</h3>
          </div>
          <ul class="strength-list">
            <li v-for="s in strengths" :key="s.label" class="strength-item">
              <div class="s-icon-wrap">
                <i :class="s.icon"></i>
              </div>
              <div class="s-text">
                <span class="s-title">{{ s.label }}</span>
                <span class="s-desc">{{ s.desc }}</span>
              </div>
            </li>
          </ul>
        </div>

        <!-- Profile Snapshot -->
        <div class="profile-panel">
          <div class="profile-card glass">
            <div class="profile-row">
              <div class="avatar-ring">
                <img
                  v-if="!avatarFailed"
                  :src="profileData.avatar"
                  alt="Hemanshu Thakar"
                  class="profile-avatar"
                  @error="avatarFailed = true"
                />
                <span v-else class="avatar-fallback">HT</span>
              </div>
              <div>
                <div class="profile-name">Hemanshu Thakar</div>
                <div class="profile-role">Full-Stack Developer · Future Stack Solution</div>
              </div>
            </div>
            <div class="profile-details">
              <div class="detail-row detail-email-row">
                <i class="fas fa-envelope"></i>
                <span class="email-text">{{ profileData.email }}</span>
                <button type="button" class="copy-email-btn" @click="copyEmail" :title="emailCopied ? 'Copied!' : 'Copy email'">
                  <i :class="emailCopied ? 'fas fa-check' : 'far fa-copy'"></i>
                  <span>{{ emailCopied ? 'Copied!' : 'Copy' }}</span>
                </button>
              </div>
              <div class="detail-row">
                <i class="fas fa-phone"></i>
                <span>+91 70162 83990</span>
              </div>
              <!-- <div class="detail-row">
                <i class="fas fa-birthday-cake"></i>
                <span>May 14, 2003</span>
              </div> -->
              <div class="detail-row">
                <i class="fas fa-map-marker-alt"></i>
                <span>Ahmedabad, Gujarat</span>
              </div>
              <div class="detail-row">
                <i class="fas fa-graduation-cap"></i>
                <span>B.E. Computer Engineering</span>
              </div>
            </div>
            <div class="profile-actions">
              <a href="#contact" class="btn btn-primary btn-sm" @click.prevent="scrollTo('contact')">
                <i class="fas fa-paper-plane"></i> Contact Me
              </a>
              <a href="#projects" class="btn btn-outline btn-sm" @click.prevent="scrollTo('projects')">
                <i class="fas fa-eye"></i> My Work
              </a>
            </div>

            <!-- Social Media Icons Integration -->
            <div class="profile-social-divider"></div>
            
            <div class="profile-social">
              <span class="social-label">Connect with me:</span>
              <div class="social-row">
                <a href="https://www.linkedin.com/in/hemanshu-thakar" target="_blank" title="LinkedIn" class="social-icon">
                  <i class="fab fa-linkedin-in"></i>
                </a>
                <a href="https://github.com/hemanshuthakar8182" target="_blank" title="GitHub" class="social-icon">
                  <i class="fab fa-github"></i>
                </a>
                <a href="mailto:Himanshuthakar8181@gmail.com" title="Email" class="social-icon">
                  <i class="fas fa-envelope"></i>
                </a>
                <a href="tel:+917016283990" title="Phone" class="social-icon">
                  <i class="fas fa-phone"></i>
                </a>
                <a href="https://wa.me/917016283990" target="_blank" title="WhatsApp" class="social-icon">
                  <i class="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Expertise Tags removed as they are present in Skills section -->
        </div>

      </div>

      <!-- GitHub Activity & Stats Widget -->
      <div class="github-widget glass reveal">
        <div class="github-header">
          <div class="github-title-wrap">
            <div class="github-icon">
              <i class="fab fa-github"></i>
            </div>
            <div>
              <h3 class="github-title">GitHub Overview</h3>
              <p class="github-sub">@hemanshuthakar8182 · Open Source &amp; Code Activity</p>
            </div>
          </div>
          <a href="https://github.com/hemanshuthakar8182" target="_blank" class="btn btn-outline btn-sm">
            <i class="fab fa-github"></i> Follow on GitHub
          </a>
        </div>

        <div class="github-metrics">
          <div class="gh-metric">
            <span class="gh-val">{{ githubStats.repos }}</span>
            <span class="gh-lbl">Public Repos</span>
          </div>
          <div class="gh-metric">
            <span class="gh-val">{{ githubStats.stars }}</span>
            <span class="gh-lbl">Total Stars</span>
          </div>
          <div class="gh-metric">
            <span class="gh-val">{{ githubStats.followers }}</span>
            <span class="gh-lbl">Followers</span>
          </div>
          <div class="gh-metric gh-langs">
            <span class="gh-lbl" style="margin-bottom: 8px; display: block;">Top Languages</span>
            <div class="lang-bar">
              <span
                v-for="lang in githubStats.languages"
                :key="lang.name"
                class="lang-segment"
                :style="{ width: lang.percent + '%', background: lang.color }"
                :title="`${lang.name}: ${lang.percent}%`"
              ></span>
            </div>
            <div class="lang-legend">
              <span v-for="lang in githubStats.languages" :key="lang.name" class="lang-item">
                <span class="lang-dot" :style="{ background: lang.color }"></span>
                {{ lang.name }} ({{ lang.percent }}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { profileData } from '../data/projects.js'

const avatarFailed = ref(false)
const emailCopied = ref(false)
let copyTimer = null

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profileData.email)
    emailCopied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { emailCopied.value = false }, 2200)
  } catch {
    window.location.href = `mailto:${profileData.email}`
  }
}

const statsGridRef = ref(null)
const hasAnimatedStats = ref(false)
let statsObserver = null

const animatedStats = reactive([
  { icon: 'fas fa-briefcase', target: 2, current: 0, suffix: '+', label: 'Years of Experience' },
  { icon: 'fas fa-layer-group', target: 8, current: 0, suffix: '+', label: 'Projects Completed' },
  { icon: 'fas fa-building', target: 3, current: 0, suffix: '', label: 'Companies Worked' },
  { icon: 'fas fa-code', target: 10, current: 0, suffix: '+', label: 'Technologies Used' },
])

const runCountAnimation = () => {
  if (hasAnimatedStats.value) return
  hasAnimatedStats.value = true
  const duration = 1200
  const startTime = performance.now()

  const step = (now) => {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    animatedStats.forEach(stat => {
      stat.current = Math.round(stat.target * eased)
    })

    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      animatedStats.forEach(stat => { stat.current = stat.target })
    }
  }
  requestAnimationFrame(step)
}

const githubStats = reactive({
  repos: '15+',
  stars: '10+',
  followers: '5+',
  languages: [
    { name: 'JavaScript', percent: 45, color: '#f7df1e' },
    { name: 'Vue / React', percent: 25, color: '#3b82f6' },
    { name: 'C# / .NET', percent: 18, color: '#8b5cf6' },
    { name: 'PHP / HTML', percent: 12, color: '#22c55e' },
  ]
})

const langColorMap = {
  JavaScript: '#f7df1e',
  Vue: '#41b883',
  TypeScript: '#3178c6',
  'C#': '#8b5cf6',
  PHP: '#777bb4',
  HTML: '#e34c26',
  CSS: '#264de4',
  Java: '#b07219',
}

const fetchGithubStats = async () => {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/hemanshuthakar8182'),
      fetch('https://api.github.com/users/hemanshuthakar8182/repos?per_page=100')
    ])

    if (userRes.ok) {
      const user = await userRes.json()
      if (typeof user.public_repos === 'number') githubStats.repos = user.public_repos
      if (typeof user.followers === 'number') githubStats.followers = user.followers
    }

    if (reposRes.ok) {
      const repos = await reposRes.json()
      if (Array.isArray(repos) && repos.length > 0) {
        const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
        githubStats.stars = totalStars

        const counts = {}
        repos.forEach(r => {
          if (r.language) counts[r.language] = (counts[r.language] || 0) + 1
        })
        const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4)
        const total = entries.reduce((sum, [, count]) => sum + count, 0)
        if (total > 0) {
          githubStats.languages = entries.map(([name, count]) => ({
            name,
            percent: Math.max(Math.round((count / total) * 100), 5),
            color: langColorMap[name] || '#60a5fa'
          }))
        }
      }
    }
  } catch {
    // Keep clean fallback values when offline or rate-limited
  }
}

onMounted(() => {
  if (statsGridRef.value) {
    statsObserver = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) {
        runCountAnimation()
        statsObserver?.disconnect()
      }
    }, { threshold: 0.2 })
    statsObserver.observe(statsGridRef.value)
  }
  fetchGithubStats()
})

onUnmounted(() => {
  statsObserver?.disconnect()
})

const strengths = [
  { icon: 'fas fa-cubes',         label: 'Full-Stack Development', desc: 'End-to-end from API design to pixel-perfect UI' },
  { icon: 'fas fa-bolt',          label: 'Fast Delivery',           desc: 'Agile workflow with quality-first mindset' },
  { icon: 'fas fa-shield-alt',    label: 'Secure & Scalable Code',  desc: 'Auth, REST APIs, and modular architecture' },
  { icon: 'fas fa-database',      label: 'Database Design',         desc: 'MySQL, MongoDB, SQL Server — optimized queries' },
  { icon: 'fas fa-mobile-alt',    label: 'Responsive Design',       desc: 'Mobile-first layouts across all devices' },
  { icon: 'fas fa-sync-alt',      label: 'API Integration',         desc: 'RESTful APIs, 3rd-party services, data flows' },
]


const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 100
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.about-section {
  padding: 120px 10%;
  position: relative;
  overflow: hidden;
}

.about-glow {
  position: absolute;
  width: 700px; height: 700px;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

.container { position: relative; z-index: 1; }

/* ===== HEADER ===== */
.section-header {
  text-align: center;
  margin-bottom: 64px;
}
.section-sub {
  font-size: 16.5px;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.75;
}

/* ===== STATS GRID ===== */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 64px;
}

.stat-card {
  padding: 32px 24px;
  border-radius: 18px;
  text-align: center;
  transition: all 0.35s ease;
  border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
}
.stat-card:hover {
  transform: translateY(-6px);
  border-color: rgba(59,130,246,0.3);
  box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.08);
}

.stat-icon {
  width: 52px; height: 52px;
  border-radius: 14px;
  background: rgba(59,130,246,0.1);
  border: 1px solid rgba(59,130,246,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  font-size: 20px;
  color: var(--accent);
}
.stat-value {
  font-size: 40px;
  font-weight: 900;
  color: #fff;
  line-height: 1;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #fff 40%, #60a5fa 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.stat-label {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

/* ===== ABOUT BODY ===== */
.about-body {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 32px;
  align-items: start;
}

/* --- Strengths Panel --- */
.strengths-panel {
  padding: 36px;
  border-radius: 22px;
  border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
}
.panel-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 32px;
}
.panel-icon {
  width: 44px; height: 44px;
  border-radius: 12px;
  background: rgba(59,130,246,0.12);
  border: 1px solid rgba(59,130,246,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: var(--accent);
}
.panel-heading h3 {
  font-size: 20px;
  font-weight: 800;
  color: #fff;
  margin: 0;
}

.strength-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.strength-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-radius: 14px;
  background: rgba(255,255,255,0.018);
  border: 1px solid rgba(255,255,255,0.04);
  transition: all 0.25s ease;
}
.strength-item:hover {
  background: rgba(59,130,246,0.05);
  border-color: rgba(59,130,246,0.15);
}
.s-icon-wrap {
  width: 38px; height: 38px;
  border-radius: 10px;
  background: rgba(59,130,246,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: var(--accent);
  flex-shrink: 0;
}
.s-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.s-title {
  font-size: 14.5px;
  font-weight: 700;
  color: #fff;
}
.s-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

/* --- Profile Panel --- */
.profile-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.profile-card {
  padding: 30px;
  border-radius: 22px;
  border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
}
.profile-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.avatar-ring {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  padding: 2px;
  background: linear-gradient(135deg, var(--accent), #8b5cf6);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 18px var(--accent-glow);
}

.profile-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  background: var(--bg-start);
}

.avatar-fallback {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--bg-start);
  color: #fff;
  font-weight: 800;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-email-row {
  flex-wrap: wrap;
}

.email-text {
  word-break: break-all;
}

.copy-email-btn {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 50px;
  border: 1px solid rgba(59, 130, 246, 0.25);
  background: rgba(59, 130, 246, 0.08);
  color: var(--accent);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.copy-email-btn:hover {
  background: var(--accent);
  color: #fff;
}

.copy-email-btn i {
  width: auto !important;
  color: inherit !important;
  font-size: 11px !important;
}
.profile-name {
  font-size: 18px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 4px;
}
.profile-role {
  font-size: 13px;
  color: var(--accent);
  font-weight: 600;
}
.profile-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}
.detail-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: var(--text-secondary);
}
.detail-row i {
  width: 16px;
  color: var(--accent);
  font-size: 13px;
  flex-shrink: 0;
}
.profile-actions {
  display: flex;
  gap: 12px;
}
.btn-sm {
  padding: 9px 20px !important;
  font-size: 13px !important;
  border-radius: 50px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

/* --- Social Connections --- */
.profile-social-divider {
  width: 100%;
  height: 1px;
  background: rgba(255, 255, 255, 0.05);
  margin: 24px 0;
}

.profile-social {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-label {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

.social-row {
  display: flex;
  gap: 12px;
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 15px;
  transition: all 0.3s ease;
}

.social-icon:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
}


/* --- GitHub Widget --- */
.github-widget {
  margin-top: 32px;
  padding: 32px 36px;
  border-radius: 22px;
  border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
}

.github-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}

.github-title-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
}

.github-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: rgba(59,130,246,0.12);
  border: 1px solid rgba(59,130,246,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: var(--accent);
}

.github-title {
  font-size: 19px;
  font-weight: 800;
  color: #fff;
  margin: 0 0 2px;
}

.github-sub {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}

.github-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(100px, 0.7fr)) 1.8fr;
  gap: 20px;
  align-items: center;
}

.gh-metric {
  padding: 16px 18px;
  border-radius: 14px;
  background: rgba(255,255,255,0.018);
  border: 1px solid rgba(255,255,255,0.04);
}

.gh-val {
  display: block;
  font-size: 26px;
  font-weight: 800;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 4px;
}

.gh-lbl {
  font-size: 12px;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.7px;
  font-weight: 600;
}

.lang-bar {
  display: flex;
  height: 8px;
  border-radius: 50px;
  overflow: hidden;
  background: rgba(255,255,255,0.06);
  margin-bottom: 10px;
  gap: 2px;
}

.lang-segment {
  height: 100%;
  transition: width 0.5s ease;
}

.lang-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.lang-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.lang-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}


/* ===== RESPONSIVE ===== */
@media (max-width: 1100px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .about-body { grid-template-columns: 1fr; }
  .github-metrics { grid-template-columns: repeat(3, 1fr); }
  .gh-langs { grid-column: 1 / -1; }
}
@media (max-width: 640px) {
  .about-section { padding: 80px 6%; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .stat-card { padding: 20px 14px; }
  .stat-value { font-size: 32px; }
  .strengths-panel { padding: 24px; }
  .github-widget { padding: 24px; }
  .github-metrics { grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .gh-metric { padding: 12px; }
  .gh-val { font-size: 20px; }
}
@media (max-width: 480px) {
  .about-section { padding: 60px 5%; }
  .stat-card { padding: 16px 10px; }
  .stat-value { font-size: 26px; }
  .stat-label { font-size: 11px; }
  .profile-card { padding: 20px; }
  .profile-row { flex-direction: column; text-align: center; gap: 12px; }
  .profile-actions { flex-direction: column; width: 100%; }
  .profile-actions .btn { width: 100%; justify-content: center; }
  .detail-row { font-size: 13px; }
  .strength-item { flex-direction: column; text-align: center; align-items: center; }
  .social-row { justify-content: center; }
  .social-label { text-align: center; }
  .github-widget { padding: 20px; }
  .github-metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .gh-metric { padding: 10px 8px; text-align: center; }
  .gh-langs { text-align: left; }
  .gh-val { font-size: 18px; }
  .gh-lbl { font-size: 10px; letter-spacing: 0.4px; }
}
</style>
