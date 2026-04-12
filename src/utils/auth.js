const USERS_KEY = 'poem_users'
const CURRENT_USER_KEY = 'poem_current_user'

export function getUsers() {
  const data = localStorage.getItem(USERS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getCurrentUser() {
  const data = localStorage.getItem(CURRENT_USER_KEY)
  return data ? JSON.parse(data) : null
}

export function setCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
}

export function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY)
}

export function isLoggedIn() {
  return getCurrentUser() !== null
}

export function register(username, password, confirmPassword) {
  if (!username || !password || !confirmPassword) {
    return { success: false, message: '请填写所有字段' }
  }

  if (password !== confirmPassword) {
    return { success: false, message: '两次输入的密码不一致' }
  }

  if (password.length < 6) {
    return { success: false, message: '密码长度至少为6位' }
  }

  const users = getUsers()
  
  if (users.find(u => u.username === username)) {
    return { success: false, message: '用户名已存在' }
  }

  const newUser = {
    id: Date.now(),
    username,
    password,
    createdAt: new Date().toISOString()
  }

  users.push(newUser)
  saveUsers(users)

  return { success: true, message: '注册成功' }
}

export function login(username, password) {
  if (!username || !password) {
    return { success: false, message: '请输入用户名和密码' }
  }

  const users = getUsers()
  const user = users.find(u => u.username === username && u.password === password)

  if (!user) {
    return { success: false, message: '用户名或密码错误' }
  }

  setCurrentUser(user)

  return { success: true, message: '登录成功', user }
}

export function logout() {
  clearCurrentUser()
  return { success: true, message: '已退出登录' }
}

export function updatePassword(username, oldPassword, newPassword) {
  const users = getUsers()
  const userIndex = users.findIndex(u => u.username === username && u.password === oldPassword)

  if (userIndex === -1) {
    return { success: false, message: '原密码错误' }
  }

  if (newPassword.length < 6) {
    return { success: false, message: '新密码长度至少为6位' }
  }

  users[userIndex].password = newPassword
  users[userIndex].updatedAt = new Date().toISOString()
  saveUsers(users)

  return { success: true, message: '密码修改成功' }
}

export function updateUserInfo(userInfo) {
  const currentUser = getCurrentUser()
  if (!currentUser) {
    return { success: false, message: '用户未登录' }
  }

  const users = getUsers()
  const userIndex = users.findIndex(u => u.id === currentUser.id)

  if (userIndex === -1) {
    return { success: false, message: '用户不存在' }
  }

  users[userIndex] = {
    ...users[userIndex],
    ...userInfo,
    updatedAt: new Date().toISOString()
  }

  saveUsers(users)
  setCurrentUser(users[userIndex])

  return { success: true, message: '用户信息更新成功' }
}
