<template>
	<div class="login-container">
		<div class="back-warpper">
			<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
		</div>
		<div class="login-content">
			<h2 class="title">用户登录</h2>
			<form @submit.prevent="handleLogin">
				<div class="form-item">
					<input type="text" v-model="phone" placeholder="请输入手机号" maxlength="11" class="form-input">
				</div>
				<div class="form-item">
					<input type="password" v-model="password" placeholder="请输入密码" class="form-input">
				</div>
				<button type="submit" class="login-btn">登录</button>
			</form>
			<div class="register-link">
				还没有账号？<router-link to="/register">立即注册</router-link>
			</div>
			<p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
		</div>
	</div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
	name: 'Login',
	data() {
		return {
			phone: '',
			password: '',
			errorMsg: ''
		}
	},
	methods: {
		...mapActions(['loginUser']),
		back() {
			this.$router.go(-1)
		},
		async handleLogin() {
			this.errorMsg = ''
			
			if (!this.phone) {
				this.errorMsg = '请输入手机号'
				return
			}
			
			if (!/^1[3-9]\d{9}$/.test(this.phone)) {
				this.errorMsg = '请输入正确的11位手机号'
				return
			}
			
			if (!this.password) {
				this.errorMsg = '请输入密码'
				return
			}
			
			const result = await this.loginUser({
				phone: this.phone,
				password: this.password
			})
			
			if (result.success) {
				this.$router.push('/index')
			} else {
				this.errorMsg = result.message
			}
		}
	}
}
</script>

<style scoped>
.login-container {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-color: #f5f5f5;
	overflow: auto;
}

.back-warpper {
	position: absolute;
	top: 15px;
	left: 15px;
	z-index: 10;
}

.back-i {
	font-size: 25px;
	color: #31c27c;
	cursor: pointer;
}

.login-content {
	margin-top: 100px;
	padding: 0 30px;
}

.title {
	font-size: 24px;
	color: #333;
	text-align: center;
	margin-bottom: 40px;
	font-weight: normal;
}

.form-item {
	margin-bottom: 20px;
}

.form-input {
	width: 100%;
	height: 45px;
	padding: 0 15px;
	font-size: 16px;
	border: 1px solid #ddd;
	border-radius: 5px;
	box-sizing: border-box;
	background-color: #fff;
	outline: none;
}

.form-input:focus {
	border-color: #31c27c;
}

.login-btn {
	width: 100%;
	height: 45px;
	background-color: #31c27c;
	color: #fff;
	font-size: 18px;
	border: none;
	border-radius: 5px;
	cursor: pointer;
	margin-top: 10px;
}

.login-btn:active {
	background-color: #2aa66a;
}

.register-link {
	text-align: center;
	margin-top: 20px;
	font-size: 14px;
	color: #666;
}

.register-link a {
	color: #31c27c;
	text-decoration: none;
}

.error-msg {
	color: #f00;
	font-size: 14px;
	text-align: center;
	margin-top: 15px;
}
</style>