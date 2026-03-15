import service from '@/utils/request'

export function register(data) {
    return service.post('/user/add', data)
}


// 启动新会话
export function startSession(data) {
    return service.post('/psychological-chat/session/start', data)
}

export function getSessionList(params) {
    return service.get('/psychological-chat/sessions', { params })
}

// 删除会话
export function deleteSession(sessionId) {
    return service.delete(`/psychological-chat/sessions/${sessionId}`)
}

// 获取会话消息
export function getSessionMessages(sessionId) {
    return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}

// 获取会话情感分析结果
export function getSessionEmotion(sessionId) {
    return service.get(`/psychological-chat/session/${sessionId}/emotion`)
}

// 提交情绪日记
export function addEmotionDiary(data) {
    return service.post('/emotion-diary', data)
}

// 获取知识库文章列表
export function getKnowledgeList(params) {
    return service.get('/knowledge/article/page', { params })
}

// 获取知识库文章详情
export function getKnowledgeDetail(articleId) {
    return service.get(`/knowledge/article/${articleId}`)
}
