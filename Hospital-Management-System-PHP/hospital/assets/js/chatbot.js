// Simple AI Chatbot for Hospital Management System
(function () {
  "use strict";

  // Knowledge Base
  const knowledgeBase = {
    greetings: {
      keywords: [
        "hello",
        "hi",
        "hey",
        "greetings",
        "good morning",
        "good afternoon",
        "good evening",
      ],
      responses: [
        "Welcome to Care & Cure Hospital Management System! How can I help you?",
        "Hello! I'm MED AI. How can I assist you today?",
        "Hi there! What can I do for you?",
      ],
    },
    services: {
      keywords: [
        "services",
        "what do you offer",
        "help",
        "treatments",
        "medical",
      ],
      responses: [
        "We offer comprehensive healthcare services including:\n• Patient Management\n• Appointment Scheduling\n• Medical History Tracking\n• Doctor Consultations\n• Emergency Care\n\nWould you like to know more about any specific service?",
      ],
    },
    appointment: {
      keywords: ["appointment", "book", "schedule", "visit", "consultation"],
      responses: [
        'To book an appointment, please click the "Book an Appointment" button at the top of the page, or visit our patient login portal.',
        "You can schedule an appointment with our doctors through our appointment booking system. Would you like me to guide you?",
      ],
    },
    hours: {
      keywords: ["hours", "open", "timing", "available", "when"],
      responses: [
        "Our hospital operates 24/7 to serve emergency cases. Regular consultations are available during business hours. Please contact us for specific department hours.",
      ],
    },
    contact: {
      keywords: ["contact", "phone", "email", "address", "reach"],
      responses: [
        "You can reach us at:\n📍 Address: Street Number 299, DJ Block, Newtown, West Bengal 700156\n📞 Phone: +91 33 2476 5102\n📧 Email: ApolloHospitalshospitalmanagementsystem@gmail.com",
      ],
    },
    fever: {
      keywords: ["fever", "temperature", "hot", "sick"],
      responses: [
        "I understand you're concerned about fever. While I can provide general information, please consult a healthcare professional for accurate diagnosis. Common fever-reducing options include acetaminophen (Tylenol) or ibuprofen (Advil). Remember to stay hydrated and rest. If fever persists or is very high, please visit the hospital immediately.",
      ],
    },
    doctors: {
      keywords: ["doctor", "specialist", "physician", "staff"],
      responses: [
        "We have highly qualified doctors across various specializations. You can view our doctor list and their availability in the appointment booking section.",
      ],
    },
    patient: {
      keywords: ["patient", "account", "login", "registration", "register"],
      responses: [
        'To access patient services, please use the "Book an Appointment" button to login or register. You\'ll be able to manage your profile, medical history, and appointments.',
      ],
    },
    default: {
      responses: [
        "I understand. Unfortunately, I don't have specific information about that. Could you try asking about our services, appointments, contact information, or hospital hours?",
        "I'm still learning about that topic. Please contact us directly or visit our Contact Us page for more specific information.",
        "That's a great question! For more detailed information, please visit the Contact Us page or speak with our staff.",
      ],
    },
  };

  // Initialize Chatbot UI
  function initChatbot() {
    createChatbotUI();
    attachEventListeners();
  }

  // Create Chatbot HTML
  function createChatbotUI() {
    const chatbotHTML = `
            <div id="med-ai-chatbot" class="med-ai-chatbot">
                <div class="chatbot-header">
                    <div class="chatbot-title">
                        <span class="chatbot-avatar">M</span>
                        <div>
                            <h3>MED AI</h3>
                            <p>Healthcare Assistant</p>
                        </div>
                    </div>
                    <button class="chatbot-close" aria-label="Close chatbot">✕</button>
                </div>
                <div class="chatbot-messages" id="chatbot-messages">
                    <div class="chat-message bot-message">
                        <div class="message-content">Welcome to MED AI! How can I help you today?</div>
                    </div>
                </div>
                <div class="chatbot-input-area">
                    <input type="text" id="chat-input" class="chat-input" placeholder="Type your message..." autocomplete="off">
                    <button class="chat-send" id="chat-send" aria-label="Send message">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <line x1="12" y1="3" x2="12" y2="15"></line>
                            <polyline points="17 8 12 3 7 8"></polyline>
                        </svg>
                    </button>
                </div>
            </div>

            <button class="med-ai-toggle" id="med-ai-toggle" aria-label="Open chatbot">
                <span class="toggle-avatar">M</span>
            </button>
        `;

    document.body.insertAdjacentHTML("beforeend", chatbotHTML);
    injectChatbotStyles();
  }

  // Inject CSS Styles
  function injectChatbotStyles() {
    const styles = `
            <style>
                /* Chatbot Toggle Button */
                .med-ai-toggle {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #007aff 0%, #0051d5 100%);
                    color: white;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 24px;
                    box-shadow: 0 4px 12px rgba(0, 122, 255, 0.4);
                    transition: all 0.3s ease;
                    z-index: 999;
                }

                .med-ai-toggle:hover {
                    transform: scale(1.1);
                    box-shadow: 0 6px 20px rgba(0, 122, 255, 0.6);
                }

                .med-ai-toggle .toggle-avatar {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                /* Chatbot Window */
                .med-ai-chatbot {
                    position: fixed;
                    bottom: 90px;
                    right: 20px;
                    width: 380px;
                    height: 500px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 5px 40px rgba(0, 0, 0, 0.16);
                    display: none;
                    flex-direction: column;
                    z-index: 1000;
                    font-family: 'Poppins', sans-serif;
                    animation: slideUp 0.3s ease;
                }

                .med-ai-chatbot.active {
                    display: flex;
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* Header */
                .chatbot-header {
                    background: linear-gradient(135deg, #007aff 0%, #0051d5 100%);
                    color: white;
                    padding: 16px;
                    border-radius: 12px 12px 0 0;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }

                .chatbot-title {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex: 1;
                }

                .chatbot-avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 18px;
                }

                .chatbot-title h3 {
                    margin: 0;
                    font-size: 16px;
                    font-weight: 600;
                }

                .chatbot-title p {
                    margin: 0;
                    font-size: 12px;
                    opacity: 0.9;
                }

                .chatbot-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    padding: 0;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: opacity 0.2s;
                }

                .chatbot-close:hover {
                    opacity: 0.8;
                }

                /* Messages Container */
                .chatbot-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 16px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    background: #f7f7f7;
                }

                .chat-message {
                    display: flex;
                    animation: fadeIn 0.3s ease;
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .bot-message {
                    justify-content: flex-start;
                }

                .user-message {
                    justify-content: flex-end;
                }

                .message-content {
                    max-width: 85%;
                    padding: 10px 14px;
                    border-radius: 12px;
                    line-height: 1.4;
                    font-size: 13px;
                    word-wrap: break-word;
                    white-space: pre-wrap;
                }

                .bot-message .message-content {
                    background: white;
                    color: #333;
                    border-bottom-left-radius: 4px;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                }

                .user-message .message-content {
                    background: linear-gradient(135deg, #007aff 0%, #0051d5 100%);
                    color: white;
                    border-bottom-right-radius: 4px;
                }

                /* Input Area */
                .chatbot-input-area {
                    display: flex;
                    gap: 8px;
                    padding: 12px 16px;
                    background: white;
                    border-top: 1px solid #eee;
                    border-radius: 0 0 12px 12px;
                }

                .chat-input {
                    flex: 1;
                    border: 1px solid #ddd;
                    border-radius: 20px;
                    padding: 10px 14px;
                    font-size: 13px;
                    font-family: 'Poppins', sans-serif;
                    outline: none;
                    transition: border-color 0.2s;
                }

                .chat-input:focus {
                    border-color: #007aff;
                }

                .chat-send {
                    background: linear-gradient(135deg, #007aff 0%, #0051d5 100%);
                    color: white;
                    border: none;
                    border-radius: 50%;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .chat-send:hover {
                    transform: scale(1.05);
                }

                .chat-send:active {
                    transform: scale(0.95);
                }

                /* Scrollbar */
                .chatbot-messages::-webkit-scrollbar {
                    width: 6px;
                }

                .chatbot-messages::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 10px;
                }

                .chatbot-messages::-webkit-scrollbar-thumb {
                    background: #ccc;
                    border-radius: 10px;
                }

                .chatbot-messages::-webkit-scrollbar-thumb:hover {
                    background: #aaa;
                }

                /* Mobile Responsive */
                @media (max-width: 480px) {
                    .med-ai-chatbot {
                        width: 100%;
                        height: 100%;
                        bottom: 0;
                        right: 0;
                        border-radius: 0;
                    }

                    .med-ai-toggle {
                        bottom: 20px;
                        right: 20px;
                    }
                }
            </style>
        `;
    document.head.insertAdjacentHTML("beforeend", styles);
  }

  // Attach Event Listeners
  function attachEventListeners() {
    const toggle = document.getElementById("med-ai-toggle");
    const chatbot = document.getElementById("med-ai-chatbot");
    const closeBtn = document.querySelector(".chatbot-close");
    const sendBtn = document.getElementById("chat-send");
    const input = document.getElementById("chat-input");

    toggle.addEventListener("click", () => {
      chatbot.classList.toggle("active");
      if (chatbot.classList.contains("active")) {
        input.focus();
      }
    });

    closeBtn.addEventListener("click", () => {
      chatbot.classList.remove("active");
    });

    sendBtn.addEventListener("click", sendMessage);
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  // Send Message
  function sendMessage() {
    const input = document.getElementById("chat-input");
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, "user");
    input.value = "";

    // Get bot response
    setTimeout(() => {
      const response = getBotResponse(message);
      addMessage(response, "bot");
    }, 500);
  }

  // Add Message to Chat
  function addMessage(text, sender) {
    const messagesContainer = document.getElementById("chatbot-messages");
    const messageEl = document.createElement("div");
    messageEl.className = `chat-message ${sender}-message`;
    messageEl.innerHTML = `<div class="message-content">${escapeHtml(
      text
    )}</div>`;
    messagesContainer.appendChild(messageEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Get Bot Response
  function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();

    for (const [category, data] of Object.entries(knowledgeBase)) {
      if (category === "default") continue;

      if (
        data.keywords &&
        data.keywords.some((keyword) => lowerMessage.includes(keyword))
      ) {
        return data.responses[
          Math.floor(Math.random() * data.responses.length)
        ];
      }
    }

    // Default response
    const defaultResponses = knowledgeBase.default.responses;
    return defaultResponses[
      Math.floor(Math.random() * defaultResponses.length)
    ];
  }

  // Escape HTML
  function escapeHtml(text) {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbot);
  } else {
    initChatbot();
  }
})();
