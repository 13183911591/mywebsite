(function() {
    // 创建样式
    const style = document.createElement('style');
    style.textContent = `
        /* 悬浮AI图标样式 */
        #ai-assistant-icon {
            position: fixed;
            bottom: 10cm;
            right: 20px;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #c9e84e, #dbf62f);
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            color: rgb(240, 16, 16);
            font-size: 24px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            transition: all 0.3s ease;
            user-select: none;
        }
        
        #ai-assistant-icon:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        }
        
        /* AI对话框样式 */
        #ai-dialog {
            position: fixed;
            bottom: 10cm;
            right: 100px;
            width: 380px;
            height: 500px; /* 固定高度 */
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
            z-index: 10001;
            display: none;
            flex-direction: column;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        
        /* 对话框头部 */
        .dialog-header {
            background: linear-gradient(135deg, #187cff, #5aa0ff);
            color: white;
            padding: 15px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: bold;
        }
        
        .close-btn {
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
        }
        
        .close-btn:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        
        /* 对话内容区域 */
        .dialog-content {
            flex: 1;
            padding: 15px;
            overflow-y: auto; /* 允许垂直滚动 */
            max-height: calc(100% - 120px); /* 固定高度减去头部和输入区域 */
            min-height: 200px;
            border-bottom: 1px solid #eee;
        }
        
        .message {
            margin-bottom: 15px;
            display: flex;
            flex-direction: column;
        }
        
        .user-message {
            align-items: flex-end;
        }
        
        .ai-message {
            align-items: flex-start;
        }
        
        .message-bubble {
            max-width: 80%;
            padding: 10px 15px;
            border-radius: 18px;
            word-wrap: break-word;
        }
        
        .user-message .message-bubble {
            background: #187cff;
            color: white;
            border-bottom-right-radius: 4px;
        }
        
        .ai-message .message-bubble {
            background: #f1f3f5;
            color: #333;
            border-bottom-left-radius: 4px;
        }
        
        /* 输入区域 - 重新设计布局 */
        .dialog-input {
            padding: 15px;
            display: flex;
            gap: 10px;
            align-items: center;
            background: #f9f9f9;
            border-top: 1px solid #eee;
        }
        
        #ai-input {
            flex: 1;
            padding: 10px 15px;
            border: 1px solid #ddd;
            border-radius: 20px;
            outline: none;
            resize: none;
            font-family: inherit;
            line-height: 1.4;
            max-height: 80px;
            min-height: 40px;
        }
        
        .button-group {
            display: flex;
            gap: 8px;
        }
        
        #send-btn, .close-btn-bottom {
            background: #187cff;
            color: white;
            border: none;
            border-radius: 20px;
            padding: 10px 20px;
            cursor: pointer;
            transition: background 0.2s;
            white-space: nowrap;
            font-size: 14px;
        }
        
        #send-btn:hover, .close-btn-bottom:hover {
            background: #0d6efd;
        }
        
        #send-btn:disabled {
            background: #ccc;
            cursor: not-allowed;
        }
        
        .close-btn-bottom {
            background: #6c757d;
        }
        
        .close-btn-bottom:hover {
            background: #5a6268;
        }
        
        /* 加载动画 */
        .typing-indicator {
            display: flex;
            padding: 10px 15px;
        }
        
        .typing-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #999;
            margin: 0 2px;
            animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }
        
        @keyframes typing {
            0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
            40% { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // 创建AI助手图标
    const aiIcon = document.createElement('div');
    aiIcon.id = 'ai-assistant-icon';
    aiIcon.title = 'AI助手';
    aiIcon.textContent = 'AI';
    document.body.appendChild(aiIcon);

    // 创建AI对话框 - 更新布局
    const aiDialog = document.createElement('div');
    aiDialog.id = 'ai-dialog';
    aiDialog.innerHTML = `
        <div class="dialog-header">
            <span>党建AI助手</span>
            <button class="close-btn">×</button>
        </div>
        <div class="dialog-content" id="chat-content">
            <div class="message ai-message">
                <div class="message-bubble">
                    您好！我是党建AI助手，可以为您解答关于党建工作的问题。
                </div>
            </div>
        </div>
        <div class="dialog-input">
            <textarea id="ai-input" placeholder="请输入您的问题..." rows="1"></textarea>
            <div class="button-group">
                <button id="send-btn">发送</button>
                <button class="close-btn-bottom">关闭</button>
            </div>
        </div>
    `;
    document.body.appendChild(aiDialog);

    // 大模型配置
    let httpUrl = new URL("wss://spark-api.xf-yun.com/v1/x1");
    let modelDomain;
    const APPID = "8cd07147";
    const API_SECRET = "YjdkMDVkMzdjYzlmOTY3NDFlZDczYTIz";
    const API_KEY = "b75c30bcc68d35f17c9504f4bec46522";
    
    // 获取DOM元素
    let chatContent = document.getElementById('chat-content');
    let aiInput = document.getElementById('ai-input');
    let sendBtn = document.getElementById('send-btn');
    let closeBtn = document.querySelector('.close-btn');
    let closeBtnBottom = document.querySelector('.close-btn-bottom');
    
    // 对话历史
    let conversationHistory = [];
    
    // AI图标点击事件
    aiIcon.addEventListener('click', function() {
        aiDialog.style.display = 'flex';
        aiInput.focus();
    });
    
    // 关闭按钮点击事件 - 顶部按钮
    closeBtn.addEventListener('click', function() {
        aiDialog.style.display = 'none';
    });
    
    // 关闭按钮点击事件 - 底部按钮
    closeBtnBottom.addEventListener('click', function() {
        aiDialog.style.display = 'none';
    });
    
    // 发送按钮点击事件
    sendBtn.addEventListener('click', sendMessage);
    
    // 输入框回车事件
    aiInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // 自动调整输入框高度
    aiInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 80) + 'px';
    });
    
    // 发送消息函数
    function sendMessage() {
        const message = aiInput.value.trim();
        if (!message) return;
        
        // 添加用户消息到对话
        addMessage('user', message);
        aiInput.value = '';
        aiInput.style.height = 'auto';
        
        // 显示AI正在输入
        showTypingIndicator();
        
        // 发送到AI
        getAIResponse(message);
    }
    
    // 添加消息到对话
    function addMessage(sender, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble';
        bubbleDiv.textContent = content;
        
        messageDiv.appendChild(bubbleDiv);
        chatContent.appendChild(messageDiv);
        
        // 滚动到底部
        chatContent.scrollTop = chatContent.scrollHeight;
        
        // 保存到历史
        if (sender === 'user') {
            conversationHistory.push({ role: 'user', content: content });
        }
    }
    
    // 显示AI正在输入
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message';
        typingDiv.id = 'typing-indicator';
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble typing-indicator';
        
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.className = 'typing-dot';
            bubbleDiv.appendChild(dot);
        }
        
        typingDiv.appendChild(bubbleDiv);
        chatContent.appendChild(typingDiv);
        chatContent.scrollTop = chatContent.scrollHeight;
    }
    
    // 隐藏AI正在输入
    function hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    // 获取AI回复
    function getAIResponse(userMessage) {
        // 构建请求参数
        let params = {
            header: {
                app_id: APPID,
                uid: "fd3f47e4-d",
            },
            parameter: {
                chat: {
                    temperature: 0.5,
                    max_tokens: 1024,
                },
            },
            payload: {
                message: {
                    text: [
                        ...conversationHistory,
                        { role: "user", content: userMessage }
                    ]
                },
            },
        };
        
        // 获取WebSocket URL
        getWebsocketUrl().then(url => {
            let ttsWS = new WebSocket(url);
            let aiResponse = "";
            
            ttsWS.onopen = () => {
                ttsWS.send(JSON.stringify(params));
            };
            
            ttsWS.onmessage = (e) => {
                let jsonData = JSON.parse(e.data);
                
                // 处理错误
                if (jsonData.header.code !== 0) {
                    console.error(`错误: ${jsonData.header.code}:${jsonData.header.message}`);
                    addMessage('ai', '抱歉，发生了错误，请稍后重试。');
                    hideTypingIndicator();
                    return;
                }
                
                // 获取内容
                let content = getContent(jsonData);
                if (content) {
                    aiResponse += content;
                }
                
                // 更新消息
                hideTypingIndicator();
                updateAIMessage(aiResponse);
                
                // 如果对话结束，关闭连接
                if (jsonData.header.code === 0 && jsonData.header.status === 2) {
                    ttsWS.close();
                    // 保存AI回复到历史
                    conversationHistory.push({ role: "assistant", content: aiResponse });
                }
            };
            
            ttsWS.onerror = (e) => {
                console.error('WebSocket错误:', e);
                hideTypingIndicator();
                addMessage('ai', '抱歉，连接出现了问题，请稍后重试。');
            };
        });
    }
    
    // 更新AI消息（用于流式输出）
    function updateAIMessage(content) {
        // 移除正在输入指示器
        hideTypingIndicator();
        
        // 查找或创建AI消息
        let aiMessage = document.querySelector('.ai-message:last-child');
        if (!aiMessage || aiMessage.querySelector('.message-bubble').textContent.includes('抱歉') || 
            aiMessage.id === 'typing-indicator') {
            aiMessage = document.createElement('div');
            aiMessage.className = 'message ai-message';
            chatContent.appendChild(aiMessage);
            
            let bubbleDiv = document.createElement('div');
            bubbleDiv.className = 'message-bubble';
            aiMessage.appendChild(bubbleDiv);
        }
        
        // 清理内容
        let cleanContent = content
            .replace(/undefined/gi, '')
            .replace(/\*\*\*/g, '')
            .replace(/\*{2,}/g, '')
            .replace(/\\n/g, '\n')
            .replace(/\s+/g, ' ')
            .trim();
        
        // 更新内容
        aiMessage.querySelector('.message-bubble').textContent = cleanContent;
        
        // 滚动到底部
        chatContent.scrollTop = chatContent.scrollHeight;
    }
    
    // 获取WebSocket URL
    function getWebsocketUrl() {
        return new Promise((resolve, reject) => {
            var apiKey = API_KEY;
            var apiSecret = API_SECRET;
            
            var url = "wss://" + httpUrl.host + httpUrl.pathname;
            var host = location.host;
            var date = new Date().toGMTString();
            var algorithm = "hmac-sha256";
            var headers = "host date request-line";
            var signatureOrigin = `host: ${host}\ndate: ${date}\nGET ${httpUrl.pathname} HTTP/1.1`;
            var signatureSha = CryptoJS.HmacSHA256(signatureOrigin, apiSecret);
            var signature = CryptoJS.enc.Base64.stringify(signatureSha);
            var authorizationOrigin = `api_key="${apiKey}", algorithm="${algorithm}", headers="${headers}", signature="${signature}"`;
            var authorization = btoa(authorizationOrigin);
            url = `${url}?authorization=${authorization}&date=${date}&host=${host}`;
            resolve(url);
        });
    }
    
    // 获取内容
    function getContent(obj) {
        var text = "";
        if (obj.payload && obj.payload.choices && obj.payload.choices.text) {
            var textArr = obj.payload.choices.text;
            for (var i = 0; i < textArr.length; i++) {
                if (textArr[i].content) {
                    let content = textArr[i].content;
                    content = content.replace(/undefined/gi, '');
                    content = content.replace(/\*\*\*/g, '');
                    content = content.replace(/\*{2,}/g, '');
                    content = content.replace(/\\n/g, '\n');
                    text += content;
                }
            }
        }
        return text;
    }
})();