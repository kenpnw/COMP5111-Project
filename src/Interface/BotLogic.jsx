// src/Logic/BotLogic.jsx

const API_ENDPOINT = 'http://192.168.5.11:8000/api/chat/';

export const BotLogic = {
    /**
     * 发送消息给 AI
     * @param {string} userMessage - 用户输入的消息
     * @returns {Promise<object>} - 返回后端响应 { question, answer }
     */
    sendMessage: async (userMessage) => {
        try {
            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage
                }),
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            // 预期返回格式: { "question": "...", "answer": "..." }
            return await response.json();
        } catch (error) {
            console.error('ChatBot Error:', error);
            throw error;
        }
    }
};