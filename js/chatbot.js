/* ═══════════════════════════════════════════
   FEILEZ_ON — AI Chatbot Module (Pre-programmed)
   ═══════════════════════════════════════════ */

const responses = {
    greeting: {
        text: '¡Hola! 👋 Soy el asistente virtual de <b>Feilez_On</b>. ¿En qué puedo ayudarte?',
        options: ['Ver estilos de tatuaje', 'Quiero agendar cita', 'Precios y tamaños', 'Cuidados del tatuaje', 'Contactar por WhatsApp']
    },
    styles: {
        text: '🎨 En <b>Feilez_On</b> trabajamos varios estilos:<br><br>• <b>Realismo</b> — Retratos, naturaleza, hiperrealismo<br>• <b>Blackwork</b> — Grandes áreas negras, dotwork<br>• <b>Minimalista</b> — Líneas finas, diseños sutiles<br>• <b>Tradicional</b> — Estilo clásico americano<br>• <b>Personalizado</b> — Tu idea única hecha arte<br><br>¿Cuál te interesa más?',
        options: ['Realismo', 'Blackwork', 'Minimalista', 'Quiero agendar cita', 'Ver portafolio']
    },
    realismo: {
        text: '📸 El <b>Realismo</b> es una de nuestras especialidades. Alejandro crea piezas que parecen fotografías en tu piel. Retratos, animales, ojos, flores... todo con un nivel de detalle increíble. ¡Mira nuestro portafolio para inspirarte!',
        options: ['Quiero agendar cita', 'Otros estilos', 'Ver portafolio']
    },
    blackwork: {
        text: '◼️ El <b>Blackwork</b> es pura intensidad. Grandes áreas de negro sólido, dotwork, y diseños geométricos que impactan. Perfecto para piezas que hablan con fuerza.',
        options: ['Quiero agendar cita', 'Otros estilos', 'Ver portafolio']
    },
    minimalista: {
        text: '✨ Los tatuajes <b>Minimalistas</b> son elegantes y sutiles. Líneas finas, pequeños símbolos, lettering delicado. Perfectos como primer tatuaje o para quienes buscan algo discreto.',
        options: ['Quiero agendar cita', 'Otros estilos', 'Precios y tamaños']
    },
    booking: {
        text: '📅 ¡Genial! Para agendar tu cita tienes dos opciones:<br><br>1️⃣ <b>Formulario rápido</b> en nuestra web (menos de 60 segundos)<br>2️⃣ <b>WhatsApp directo</b> con nuestro equipo<br><br>¿Cuál prefieres?',
        options: ['Ir al formulario', 'Agendar por WhatsApp', 'Tengo dudas primero']
    },
    prices: {
        text: '💰 Los precios varían según:<br><br>• <b>Tamaño:</b> Pequeño (3-5cm), Mediano (5-15cm), Grande (15-30cm), Extra (+30cm)<br>• <b>Detalle:</b> A mayor complejidad, más tiempo<br>• <b>Ubicación:</b> Algunas zonas requieren más trabajo<br><br>La mejor forma de obtener una cotización es enviarnos tu idea por WhatsApp o agendar una consulta. ¡Es gratis!',
        options: ['Agendar consulta gratis', 'Contactar WhatsApp', 'Otros estilos']
    },
    care: {
        text: '🧴 <b>Cuidados post-tatuaje:</b><br><br>1. Mantén el vendaje 2-4 horas<br>2. Lava suavemente con jabón neutro<br>3. Aplica crema hidratante sin fragancia<br>4. No rasques ni toques la costra<br>5. Evita sol directo y piscinas 2-3 semanas<br>6. Usa ropa holgada sobre el tatuaje<br><br>¡Tu tatuaje sanará perfecto siguiendo estos pasos! 💪',
        options: ['Quiero agendar cita', 'Otros estilos', 'Más preguntas']
    },
    process: {
        text: '🔧 <b>Proceso de un tatuaje:</b><br><br>1️⃣ <b>Consulta:</b> Nos cuentas tu idea<br>2️⃣ <b>Diseño:</b> Creamos el boceto personalizado<br>3️⃣ <b>Aprobación:</b> Tú decides si está perfecto<br>4️⃣ <b>Sesión:</b> Tatuamos en ambiente profesional<br>5️⃣ <b>Cuidados:</b> Te guiamos para la sanación<br><br>¿Listo para empezar?',
        options: ['Quiero agendar cita', 'Precios y tamaños', 'Cuidados del tatuaje']
    },
    whatsapp: {
        text: '💬 Te redirijo a nuestro WhatsApp para que puedas hablar directamente con nuestro equipo. ¡Te atendemos rápido!',
        options: ['Ir al formulario', 'Otros estilos', 'Más preguntas']
    },
    portfolio: {
        text: '🖼️ ¡Nuestra galería tiene más de 45 trabajos! Puedes filtrar por estilo: Realismo, Blackwork, Minimalista y Personalizado. ¡Navega y encuentra inspiración!',
        options: ['Quiero agendar cita', 'Precios y tamaños', 'Otros estilos']
    },
    doubts: {
        text: '🤔 ¡Claro! Pregúntame lo que necesites. Aquí algunos temas populares:',
        options: ['¿Duele mucho?', 'Precios y tamaños', 'Cuidados del tatuaje', 'Proceso completo', 'Contactar WhatsApp']
    },
    pain: {
        text: '💪 <b>¿Duele?</b><br><br>La verdad es que depende de la zona y tu tolerancia. Las zonas con más hueso o nervios duelen más (costillas, pies, cuello). Las zonas con más músculo son más tolerables (brazo, pierna, espalda).<br><br>Pero no te preocupes — ¡la mayoría de nuestros clientes dicen que es mucho menos de lo que esperaban!',
        options: ['Quiero agendar cita', 'Otros estilos', 'Cuidados del tatuaje']
    },
    default: {
        text: '🤔 No estoy seguro de entender tu pregunta. ¿Puedo ayudarte con alguna de estas opciones?',
        options: ['Ver estilos de tatuaje', 'Quiero agendar cita', 'Precios y tamaños', 'Cuidados del tatuaje', 'Contactar WhatsApp']
    }
};

// Keyword mapping
const keywordMap = {
    'estilo': 'styles', 'estilos': 'styles',
    'realismo': 'realismo', 'realista': 'realismo',
    'blackwork': 'blackwork', 'black': 'blackwork',
    'minimalista': 'minimalista', 'minimal': 'minimalista', 'fino': 'minimalista',
    'cita': 'booking', 'agendar': 'booking', 'reservar': 'booking', 'formulario': 'booking', 'ir al formulario': 'booking',
    'precio': 'prices', 'precios': 'prices', 'costo': 'prices', 'tamaño': 'prices', 'tamaños': 'prices', 'cuánto': 'prices', 'cuanto': 'prices',
    'cuidado': 'care', 'cuidados': 'care', 'sanar': 'care', 'curar': 'care',
    'whatsapp': 'whatsapp', 'contactar': 'whatsapp',
    'portafolio': 'portfolio', 'galería': 'portfolio', 'galeria': 'portfolio', 'fotos': 'portfolio', 'ver portafolio': 'portfolio',
    'duele': 'pain', 'dolor': 'pain',
    'proceso': 'process', 'cómo es': 'process',
    'hola': 'greeting', 'buenas': 'greeting', 'hey': 'greeting', 'buenos': 'greeting',
    'duda': 'doubts', 'dudas': 'doubts', 'preguntas': 'doubts', 'otros': 'styles', 'más preguntas': 'doubts',
    'consulta': 'booking', 'agendar consulta gratis': 'booking', 'tengo dudas primero': 'doubts',
    'agendar por whatsapp': 'whatsapp', 'contactar por whatsapp': 'whatsapp', 'contactar whatsapp': 'whatsapp',
    'otros estilos': 'styles',
    '¿duele mucho?': 'pain',
    'proceso completo': 'process',
};

export function initChatbot() {
    const toggle = document.getElementById('chatbot-toggle');
    const window_ = document.getElementById('chatbot-window');
    const close = document.getElementById('chatbot-close');
    const messages = document.getElementById('chatbot-messages');
    const input = document.getElementById('chatbot-input');
    const send = document.getElementById('chatbot-send');

    if (!toggle) return;

    let isOpen = false;
    let initialized = false;

    function openChat() {
        isOpen = true;
        window_.classList.add('active');
        toggle.style.display = 'none';
        if (!initialized) {
            initialized = true;
            showBotMessage(responses.greeting);
        }
        input.focus();
    }

    function closeChat() {
        isOpen = false;
        window_.classList.remove('active');
        toggle.style.display = 'flex';
    }

    toggle.addEventListener('click', openChat);
    close.addEventListener('click', closeChat);

    function showBotMessage(response, delay = 600) {
        // Typing indicator
        const typing = document.createElement('div');
        typing.className = 'chat-message bot';
        typing.innerHTML = '<b>...</b>';
        typing.style.opacity = '0.5';
        messages.appendChild(typing);
        messages.scrollTop = messages.scrollHeight;

        setTimeout(() => {
            typing.remove();

            const msgEl = document.createElement('div');
            msgEl.className = 'chat-message bot';
            msgEl.innerHTML = response.text;
            messages.appendChild(msgEl);

            if (response.options && response.options.length > 0) {
                const optionsEl = document.createElement('div');
                optionsEl.className = 'chat-options';
                response.options.forEach(opt => {
                    const btn = document.createElement('button');
                    btn.className = 'chat-option';
                    btn.textContent = opt;
                    btn.addEventListener('click', () => handleUserInput(opt));
                    optionsEl.appendChild(btn);
                });
                messages.appendChild(optionsEl);
            }

            messages.scrollTop = messages.scrollHeight;
        }, delay);
    }

    function showUserMessage(text) {
        const msgEl = document.createElement('div');
        msgEl.className = 'chat-message user';
        msgEl.textContent = text;
        messages.appendChild(msgEl);
        messages.scrollTop = messages.scrollHeight;
    }

    function handleUserInput(text) {
        showUserMessage(text);

        // Remove previous options
        messages.querySelectorAll('.chat-options').forEach(el => el.remove());

        const lower = text.toLowerCase().trim();

        // Check direct keyword matches
        let responseKey = null;
        for (const [keyword, key] of Object.entries(keywordMap)) {
            if (lower === keyword || lower.includes(keyword)) {
                responseKey = key;
                break;
            }
        }

        const response = responseKey ? responses[responseKey] : responses.default;

        // Special actions
        if (responseKey === 'whatsapp') {
            setTimeout(() => {
                window.open('https://wa.me/573053793500?text=Hola%20Feilez_On%2C%20tengo%20una%20consulta%20sobre%20tatuajes.%20%F0%9F%96%8A%EF%B8%8F', '_blank');
            }, 1000);
        }

        if (responseKey === 'booking' && (lower.includes('formulario') || lower === 'ir al formulario')) {
            setTimeout(() => {
                closeChat();
                document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
            }, 800);
        }

        if (responseKey === 'portfolio' && (lower.includes('portafolio') || lower === 'ver portafolio')) {
            setTimeout(() => {
                closeChat();
                document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
            }, 800);
        }

        showBotMessage(response);
    }

    // Text input
    function handleSend() {
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        handleUserInput(text);
    }

    send.addEventListener('click', handleSend);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
    });
}
