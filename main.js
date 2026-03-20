import { createClient } from '@supabase/supabase-js'

// Supabase Configuration
const SUPABASE_URL = 'https://dbipqyfhtxekziodokzg.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRiaXBxeWZodHhla3ppb2Rva3pnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwMzczMjcsImV4cCI6MjA4OTYxMzMyN30.BI7XeI5W24iuM8kewEQ3HOd1UUkTHVf9776q2Vey8Bw'
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// DOM Elements
const navMenu = document.getElementById('nav-menu')
const navToggle = document.getElementById('nav-toggle')
const header = document.querySelector('.header')
const contactForm = document.getElementById('contact-form')
const formStatus = document.getElementById('form-status')
const modalContainer = document.getElementById('modal-container')
const modalContent = document.getElementById('modal-content')
const modalClose = document.querySelector('.modal-close')

// Navigation Logic
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active')
    navToggle.classList.toggle('active')
})

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active')
        navToggle.classList.remove('active')
    })
})

// Header scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '10px 0'
        header.style.background = 'rgba(255, 255, 255, 0.95)'
    } else {
        header.style.padding = '20px 0'
        header.style.background = 'rgba(255, 255, 255, 0.8)'
    }
    highlightNavLink()
})

// Highlight active nav link on scroll
function highlightNavLink() {
    const sections = document.querySelectorAll('section')
    const navLinks = document.querySelectorAll('.nav-link')
    
    let current = ''
    sections.forEach(section => {
        const sectionTop = section.offsetTop
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id')
        }
    })

    navLinks.forEach(link => {
        link.classList.remove('active')
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active')
        }
    })
}

// Form Submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    
    const submitBtn = document.getElementById('submit-btn')
    submitBtn.innerText = 'Enviando...'
    submitBtn.disabled = true
    
    const formData = new FormData(contactForm)
    const data = {
        full_name: formData.get('full_name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        city: formData.get('city'),
        created_at: new Date().toISOString()
    }

    try {
        const { error } = await supabase
            .from('leads')
            .insert([data])

        if (error) throw error

        formStatus.innerText = '✅ ¡Mensaje enviado con éxito! Nos contactaremos pronto.'
        formStatus.style.color = '#28a745'
        contactForm.reset()
    } catch (error) {
        console.error('Error:', error)
        formStatus.innerText = '❌ Error al enviar. Por favor intenta de nuevo.'
        formStatus.style.color = '#e63946'
    } finally {
        submitBtn.innerText = 'Enviar Mensaje'
        submitBtn.disabled = false
    }
})

// Modal Logic
const legalContent = {
    terms: `
        <h2>📄 1. TÉRMINOS Y CONDICIONES</h2>
        <p><strong>Vita Life – Plataforma de Salud Sexual</strong></p>
        <p><strong>1. Naturaleza del servicio</strong><br>
        Vita Life es una plataforma digital que facilita la conexión entre pacientes y profesionales de la salud, ofreciendo programas de bienestar sexual integral.<br>
        Vita Life no presta directamente servicios médicos, sino que actúa como intermediario en la coordinación de citas y programas con profesionales independientes.</p>
        <hr>
        <p><strong>2. Aceptación de los términos</strong><br>
        Al acceder y utilizar la plataforma, el usuario acepta los presentes términos y condiciones.</p>
        <hr>
        <p><strong>3. Servicios ofrecidos</strong><br>
        • Programas de evaluación inicial<br>
        • Coordinación de citas médicas<br>
        • Acompañamiento en programas de bienestar<br>
        • Seguimiento del paciente</p>
        <hr>
        <p><strong>4. Responsabilidad médica</strong><br>
        Los servicios médicos son prestados por profesionales independientes.<br>
        👉 Vita Life no es responsable por diagnósticos, tratamientos o resultados médicos.</p>
        <hr>
        <p><strong>5. Obligaciones del usuario</strong><br>
        El usuario se compromete a:<br>
        • Proporcionar información veraz<br>
        • Asistir a sus citas<br>
        • Seguir las indicaciones médicas</p>
        <hr>
        <p><strong>6. Pagos</strong><br>
        • Los pagos realizados corresponden al programa contratado<br>
        • No incluyen servicios adicionales no especificados<br>
        • Las políticas de reembolso deben definirse claramente</p>
        <hr>
        <p><strong>7. Cancelaciones</strong><br>
        • Las citas deben cancelarse con mínimo 24 horas de anticipación<br>
        • En caso contrario, pueden generarse cargos</p>
        <hr>
        <p><strong>8. Protección de datos</strong><br>
        El tratamiento de datos personales se rige por la política de Habeas Data de Vita Life.</p>
        <hr>
        <p><strong>9. Modificaciones</strong><br>
        Vita Life puede modificar estos términos en cualquier momento.</p>
    `,
    consent: `
        <h2>📄 2. CONSENTIMIENTO INFORMADO</h2>
        <p><strong>CONSENTIMIENTO INFORMADO PARA PARTICIPACIÓN EN PROGRAMA DE SALUD SEXUAL</strong></p>
        <hr>
        <p><strong>1. Naturaleza del programa</strong><br>
        He sido informado(a) que participaré en un programa de evaluación y tratamiento de salud sexual que puede incluir:<br>
        • Consulta psicológica<br>
        • Consulta médica (urología/ginecología)<br>
        • Evaluación hormonal<br>
        • Tratamientos adicionales</p>
        <hr>
        <p><strong>2. Profesionales independientes</strong><br>
        Entiendo que los servicios son prestados por profesionales independientes, y Vita Life actúa únicamente como plataforma de coordinación.</p>
        <hr>
        <p><strong>3. Riesgos y beneficios</strong><br>
        Comprendo que:<br>
        • Los resultados pueden variar<br>
        • Todo tratamiento médico puede implicar riesgos<br>
        • No se garantiza un resultado específico</p>
        <hr>
        <p><strong>4. Autorización</strong><br>
        Autorizo:<br>
        ✔ Evaluación médica<br>
        ✔ Uso de mi información para fines del tratamiento<br>
        ✔ Coordinación entre profesionales</p>
        <hr>
        <p><strong>5. Confidencialidad</strong><br>
        Mi información será tratada de manera confidencial conforme a la ley.</p>
        <hr>
        <p><strong>6. Aceptación</strong><br>
        Declaro que he leído y comprendido este consentimiento.</p>
    `,
    data: `
        <h2>📄 3. POLÍTICA DE PROTECCIÓN DE DATOS (HABEAS DATA)</h2>
        <p><strong>Vita Life – Protección de Datos Personales</strong></p>
        <hr>
        <p><strong>1. Responsable del tratamiento</strong><br>
        Vita Life es responsable del tratamiento de los datos personales recolectados a través de su plataforma.</p>
        <hr>
        <p><strong>2. Datos recolectados</strong><br>
        • Nombre<br>
        • Identificación<br>
        • Teléfono<br>
        • Correo electrónico<br>
        • Información médica relevante</p>
        <hr>
        <p><strong>3. Finalidad</strong><br>
        Los datos serán utilizados para:<br>
        ✔ Coordinación de citas<br>
        ✔ Prestación de servicios<br>
        ✔ Seguimiento del paciente<br>
        ✔ Comunicación</p>
        <hr>
        <p><strong>4. Derechos del titular</strong><br>
        El usuario tiene derecho a:<br>
        • Conocer, actualizar y rectificar sus datos<br>
        • Solicitar eliminación<br>
        • Revocar autorización</p>
        <hr>
        <p><strong>5. Seguridad</strong><br>
        Vita Life implementa medidas para proteger la información contra acceso no autorizado.</p>
        <hr>
        <p><strong>6. Autorización</strong><br>
        El usuario autoriza el tratamiento de sus datos al aceptar los términos.</p>
    `
}

document.querySelectorAll('.modal-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const type = trigger.getAttribute('data-modal')
        modalContent.innerHTML = legalContent[type]
        modalContainer.style.display = 'flex'
        document.body.style.overflow = 'hidden'
    })
})

modalClose.addEventListener('click', () => {
    modalContainer.style.display = 'none'
    document.body.style.overflow = 'auto'
})

window.addEventListener('click', (e) => {
    if (e.target === modalContainer) {
        modalContainer.style.display = 'none'
        document.body.style.overflow = 'auto'
    }
})
