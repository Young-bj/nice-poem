const STORAGE_KEY = 'poem_records'
const SCORE_KEY = 'user_score'
const ANIMAL_CARDS_KEY = 'animal_cards'

export function getRecords() {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : {}
}

export function saveRecord(poemId, score) {
  const records = getRecords()
  const now = new Date().toISOString()
  
  if (!records[poemId]) {
    records[poemId] = {
      scores: [],
      bestScore: 0,
      lastDate: null,
      needsReview: false
    }
  }
  
  records[poemId].scores.push({
    score,
    date: now
  })
  
  if (score > records[poemId].bestScore) {
    records[poemId].bestScore = score
  }
  
  records[poemId].lastDate = now
  records[poemId].needsReview = score < 60
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  return records[poemId]
}

export function getLowScorePoems(poems) {
  const records = getRecords()
  return poems.filter(poem => {
    const record = records[poem.id]
    return record && record.needsReview
  })
}

export function getPoemRecord(poemId) {
  const records = getRecords()
  return records[poemId] || null
}

export function getWeeklyStats() {
  const records = getRecords()
  const now = new Date()
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  
  let totalRecited = 0
  let totalScore = 0
  let perfectScores = 0
  
  Object.values(records).forEach(record => {
    record.scores.forEach(s => {
      const scoreDate = new Date(s.date)
      if (scoreDate >= weekAgo) {
        totalRecited++
        totalScore += s.score
        if (s.score === 100) perfectScores++
      }
    })
  })
  
  return {
    totalRecited,
    averageScore: totalRecited > 0 ? Math.round(totalScore / totalRecited) : 0,
    perfectScores
  }
}

// 积分系统相关

export function getScore() {
  const score = localStorage.getItem(SCORE_KEY)
  return score ? parseInt(score) : 0
}

export function addScore(points) {
  const currentScore = getScore()
  const newScore = currentScore + points
  localStorage.setItem(SCORE_KEY, newScore.toString())
  return newScore
}

export function resetScore() {
  localStorage.removeItem(SCORE_KEY)
  return 0
}

export function getScoreHistory() {
  const history = localStorage.getItem('score_history')
  return history ? JSON.parse(history) : []
}

export function addScoreHistory(poemId, poemTitle, points, totalScore) {
  const history = getScoreHistory()
  const newRecord = {
    poemId,
    poemTitle,
    points,
    totalScore,
    date: new Date().toISOString()
  }
  history.push(newRecord)
  // 只保留最近100条记录
  if (history.length > 100) {
    history.splice(0, history.length - 100)
  }
  localStorage.setItem('score_history', JSON.stringify(history))
  return history
}

// 动物卡片系统相关

export function getAnimalCards() {
  const cards = localStorage.getItem(ANIMAL_CARDS_KEY)
  return cards ? JSON.parse(cards) : []
}

export function addAnimalCard(cardId) {
  const cards = getAnimalCards()
  if (!cards.includes(cardId)) {
    cards.push(cardId)
    localStorage.setItem(ANIMAL_CARDS_KEY, JSON.stringify(cards))
  }
  return cards
}

export function hasAnimalCard(cardId) {
  const cards = getAnimalCards()
  return cards.includes(cardId)
}
