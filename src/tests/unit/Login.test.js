import { mount } from '@vue/test-utils'
import Login from '../../views/auth/Login.vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: []
})

describe('Login Component', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(Login, {
      global: {
        plugins: [createPinia(), router]
      }
    })
  })

  test('renders login form correctly', () => {
    expect(wrapper.find('h2').text()).toBe('登录')
    expect(wrapper.find('el-input[placeholder="请输入用户名"]').exists()).toBe(true)
    expect(wrapper.find('el-input[placeholder="请输入密码"]').exists()).toBe(true)
    expect(wrapper.find('el-button[type="primary"]').text()).toBe('登录')
    expect(wrapper.find('el-button').at(1).text()).toBe('注册')
    expect(wrapper.find('el-button[type="info"]').text()).toBe('游客模式')
  })

  test('form validation works correctly', async () => {
    await wrapper.find('el-button[type="primary"]').trigger('click')
    expect(wrapper.find('.el-form-item__error').exists()).toBe(true)
  })

  test('goToRegister method works', async () => {
    const push = jest.spyOn(router, 'push')
    await wrapper.find('el-button').at(1).trigger('click')
    expect(push).toHaveBeenCalledWith('/register')
  })

  test('enterGuestMode method works', async () => {
    const push = jest.spyOn(router, 'push')
    await wrapper.find('el-button[type="info"]').trigger('click')
    expect(push).toHaveBeenCalledWith('/')
  })
})
