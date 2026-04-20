<template>
	<div class="register-container">
		<div class="back-warpper">
			<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
		</div>
		<div class="register-content">
			<h2 class="title">用户注册</h2>
			<form @submit.prevent="handleRegister">
				<div class="form-item">
					<input type="text" v-model="phone" placeholder="请输入11位手机号" maxlength="11" class="form-input">
				</div>
				<div class="form-item">
					<input type="password" v-model="password" placeholder="请输入密码" class="form-input">
				</div>
				<div class="form-item">
					<input type="password" v-model="confirmPassword" placeholder="请确认密码" class="form-input">
				</div>
				<button type="submit" class="register-btn">注册</button>
			</form>
			<div class="login-link">
				已有账号？<router-link to="/login">立即登录</router-link>
			</div>
			<p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
			<p v-if="successMsg" class="success-msg">{{ successMsg }}</p>
		</div>
	</div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
	name: 'Register',
	data() {
		return {
			phone: '',
			password: '',
			confirmPassword: '',
			errorMsg: '',
			successMsg: ''
		}
	},
	methods: {
		...mapActions(['registerUser']),
		back() {
			this.$router.go(-1)
		},
		handleRegister() {
			this.errorMsg = ''
			this.successMsg = ''
			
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
			
			if (this.password.length < 6) {
				this.errorMsg = '密码长度至少6位'
				return
			}
			
			if (!this.confirmPassword) {
				this.errorMsg = '请确认密码'
				return
			}
			
			if (this.password !== this.confirmPassword) {
				this.errorMsg = '两次输入的密码不一致'
				return
			}
			
			const result = this.registerUser({
				phone: this.phone,
				password: this.password,
				username: '用户' + this.phone.slice(-4)
			})
			
			if (result.success) {
				this.successMsg = '注册成功，2秒后跳转到登录页面...'
				setTimeout(() => {
					this.$router.push('/login')
				}, 2000)
			} else {
				this.errorMsg = result.message
			}
		}
	}
}
</script>

<style scoped>
.register-container {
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

.register-content {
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

.register-btn {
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

.register-btn:active {
	background-color: #2aa66a;
}

.login-link {
	text-align: center;
	margin-top: 20px;
	font-size: 14px;
	color: #666;
}

.login-link a {
	color: #31c27c;
	text-decoration: none;
}

.error-msg {
	color: #f00;
	font-size: 14px;
	text-align: center;
	margin-top: 15px;
}

.success-msg {
	color: #31c27c;
	font-size: 14px;
	text-align: center;
	margin-top: 15px;
}
</style>