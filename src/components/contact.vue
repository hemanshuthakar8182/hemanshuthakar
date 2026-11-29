<template>
  <section id="contact">
    <div class="container contact-container">
      <div class="contact-header text-center reveal">
        <span class="section-tag">Get in Touch</span>
        <h2 class="section-title">Let's innovate <span class="gradient-text">together.</span></h2>
        <p class="contact-subtitle">
          Have a project in mind or just want to say hi? Drop me a message — I'll get back to you!
        </p>
        <div class="quick-copy-wrap">
          <button type="button" class="quick-copy-pill glass" @click="copyDirectEmail">
            <i class="fas fa-envelope"></i>
            <span>Himanshuthakar8181@gmail.com</span>
            <span class="copy-tag">
              <i :class="copied ? 'fas fa-check' : 'far fa-copy'"></i>
              {{ copied ? 'Copied!' : 'Copy' }}
            </span>
          </button>
        </div>
      </div>
      
      <div class="contact-wrapper">
        <form @submit.prevent="handleSubmit" class="contact-form glass reveal">

          <!-- Success Message -->
          <div v-if="formStatus === 'success'" class="form-alert success">
            <i class="fas fa-check-circle"></i>
            <span>{{ statusMessage }}</span>
          </div>

          <!-- Error Message -->
          <div v-if="formStatus === 'error'" class="form-alert error">
            <i class="fas fa-exclamation-circle"></i>
            <span>Something went wrong. Please email me directly at <a href="mailto:Himanshuthakar8181@gmail.com">Himanshuthakar8181@gmail.com</a></span>
          </div>

          <div class="form-row">
            <div class="input-container">
              <input v-model="form.name" type="text" id="name" placeholder=" " required :disabled="isSending" />
              <label for="name">Your Name</label>
              <div class="focus-line"></div>
            </div>
            <div class="input-container">
              <input v-model="form.email" type="email" id="email" placeholder=" " required :disabled="isSending" />
              <label for="email">Email Address</label>
              <div class="focus-line"></div>
            </div>
          </div>
          
          <div class="input-container">
            <input v-model="form.subject" type="text" id="subject" placeholder=" " required :disabled="isSending" />
            <label for="subject">Subject</label>
            <div class="focus-line"></div>
          </div>
          
          <div class="input-container">
            <textarea v-model="form.message" id="message" rows="5" placeholder=" " required :disabled="isSending"></textarea>
            <label for="message">Your Message</label>
            <div class="focus-line"></div>
          </div>
          
          <button type="submit" class="btn btn-primary submit-btn" :disabled="isSending">
            <span v-if="isSending"><i class="fas fa-spinner fa-spin"></i> Sending...</span>
            <span v-else>Send Message <i class="fas fa-paper-plane"></i></span>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'

// ─── EmailJS Config ───────────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and create a free account
// 2. Create an Email Service (Gmail) → copy Service ID
// 3. Create an Email Template → copy Template ID
// 4. Go to Account → copy your Public Key
// Replace the values below with yours:
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'aBcDeFgHiJkLmNoP'
// ──────────────────────────────────────────────────────────────────────

const form = reactive({ name: '', email: '', subject: '', message: '' })
const isSending = ref(false)
const formStatus = ref(null) // null | 'success' | 'error'
const statusMessage = ref("Message sent successfully! I'll get back to you soon.")
const copied = ref(false)

const copyDirectEmail = async () => {
  try {
    await navigator.clipboard.writeText('Himanshuthakar8181@gmail.com')
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch {
    window.location.href = 'mailto:Himanshuthakar8181@gmail.com'
  }
}

const isEmailJsConfigured = () =>
  EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
  EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
  EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY'

const handleSubmit = async () => {
  isSending.value = true
  formStatus.value = null

  // Graceful mailto fallback until EmailJS credentials are configured
  if (!isEmailJsConfigured()) {
    const mailSubject = encodeURIComponent(`[Portfolio] ${form.subject}`)
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.location.href = `mailto:Himanshuthakar8181@gmail.com?subject=${mailSubject}&body=${mailBody}`
    statusMessage.value = 'Opening your email app with your message pre-filled!'
    formStatus.value = 'success'
    isSending.value = false
    setTimeout(() => { formStatus.value = null }, 6000)
    return
  }

  try {
    // Dynamically load EmailJS SDK only when form is submitted
    const emailjs = await import('https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js')
      .then(m => m.default || m)

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name:    form.name,
        from_email:   form.email,
        subject:      form.subject,
        message:      form.message,
        reply_to:     form.email,
        to_name:      'Hemanshu',
      },
      EMAILJS_PUBLIC_KEY
    )

    statusMessage.value = "Message sent successfully! I'll get back to you soon."
    formStatus.value = 'success'
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''

    // Auto-hide success message after 6s
    setTimeout(() => { formStatus.value = null }, 6000)

  } catch (err) {
    console.error('EmailJS error:', err)
    formStatus.value = 'error'
  } finally {
    isSending.value = false
  }
}
</script>

<style scoped>
.text-center { text-align: center; }

.contact-container { max-width: 900px; }

.contact-subtitle {
  color: var(--text-secondary);
  font-size: 18px;
  max-width: 600px;
  margin: 0 auto 24px;
}

.quick-copy-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 48px;
}

.quick-copy-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  border-radius: 50px;
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
}

.quick-copy-pill:hover {
  border-color: var(--border-accent);
  color: var(--text-primary);
  transform: translateY(-2px);
}

.quick-copy-pill > i {
  color: var(--accent);
}

.copy-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 50px;
  background: rgba(59, 130, 246, 0.12);
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
}

/* Alert Messages */
.form-alert {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 20px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
}

.form-alert.success {
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.25);
  color: #4ade80;
}

.form-alert.error {
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.25);
  color: #f87171;
}

.form-alert i { font-size: 18px; margin-top: 2px; flex-shrink: 0; }
.form-alert a { color: inherit; text-decoration: underline; word-break: break-all; }

.contact-form {
  padding: 60px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

.input-container {
  position: relative;
  width: 100%;
}

.input-container input,
.input-container textarea {
  width: 100%;
  padding: 12px 0;
  font-family: inherit;
  font-size: 16px;
  color: #fff;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border-white);
  outline: none;
  transition: var(--transition);
  resize: none;
}

.input-container input:disabled,
.input-container textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.input-container label {
  position: absolute;
  top: 12px;
  left: 0;
  color: var(--text-secondary);
  pointer-events: none;
  transition: var(--transition);
  font-size: 16px;
}

.focus-line {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent);
  transition: var(--transition);
  box-shadow: 0 0 10px var(--accent-glow);
}

.input-container input:focus ~ label,
.input-container input:not(:placeholder-shown) ~ label,
.input-container textarea:focus ~ label,
.input-container textarea:not(:placeholder-shown) ~ label {
  top: -20px;
  font-size: 13px;
  color: var(--accent);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.input-container input:focus ~ .focus-line,
.input-container textarea:focus ~ .focus-line {
  width: 100%;
}

.submit-btn {
  width: 100%;
  justify-content: center;
  margin-top: 20px;
  padding: 16px;
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none !important;
}

@media (max-width: 768px) {
  .contact-form { padding: 40px 20px; }
  .form-row { grid-template-columns: 1fr; gap: 40px; }
}

@media (max-width: 480px) {
  .contact-form { padding: 30px 20px; border-radius: 20px; gap: 20px; }
  .form-row { gap: 20px; }
  .contact-subtitle { font-size: 14.5px; margin-bottom: 30px; }
  .input-container input, .input-container textarea { font-size: 14px; padding: 10px 0; }
  .submit-btn { padding: 12px; font-size: 14px; }
}
</style>
