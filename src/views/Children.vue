<template>
	<div class="children-container">
		<div class="header-bar">
			<div class="back-warpper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">儿童模式</h2>
		</div>
		
		<div class="content">
			<div class="welcome-card">
				<span class="welcome-icon">🎈</span>
				<p class="welcome-text">欢迎来到儿童乐园！</p>
				<p class="welcome-desc">小朋友，这里有好听的儿歌、有趣的故事、经典的国学和精彩的动画哦！</p>
			</div>
			
			<div class="category-grid">
				<div class="category-card" @click="goToSong">
					<div class="category-icon song-icon">🎵</div>
					<div class="category-info">
						<h3 class="category-name">儿歌</h3>
						<p class="category-desc">好听的儿歌陪伴成长</p>
					</div>
					<div class="category-arrow">
						<i class="iconfont icon-arrow-right"></i>
					</div>
				</div>
				
				<div class="category-card" @click="goToStory">
					<div class="category-icon story-icon">📖</div>
					<div class="category-info">
						<h3 class="category-name">故事</h3>
						<p class="category-desc">精彩故事开阔眼界</p>
					</div>
					<div class="category-arrow">
						<i class="iconfont icon-arrow-right"></i>
					</div>
				</div>
				
				<div class="category-card" @click="goToGuoxue">
					<div class="category-icon guoxue-icon">📚</div>
					<div class="category-info">
						<h3 class="category-name">国学</h3>
						<p class="category-desc">经典国学启迪智慧</p>
					</div>
					<div class="category-arrow">
						<i class="iconfont icon-arrow-right"></i>
					</div>
				</div>
				
				<div class="category-card" @click="goToAnimation">
					<div class="category-icon animation-icon">🎬</div>
					<div class="category-info">
						<h3 class="category-name">动画</h3>
						<p class="category-desc">趣味动画欢乐多</p>
					</div>
					<div class="category-arrow">
						<i class="iconfont icon-arrow-right"></i>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'Children',
	methods: {
		back() {
			this.$router.go(-1)
		},
		goToSong() {
			this.$router.push('/children/song')
		},
		goToStory() {
			this.$router.push('/children/story')
		},
		goToGuoxue() {
			this.$router.push('/children/guoxue')
		},
		goToAnimation() {
			this.$router.push('/children/animation')
		}
	}
}
</script>

<style scoped>
.children-container {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-color: #f5f5f5;
	overflow-y: auto;
}

.header-bar {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 50px;
	background-color: #31c27c;
	display: flex;
	align-items: center;
	z-index: 10;
}

.back-warpper {
	margin-left: 15px;
}

.back-i {
	font-size: 25px;
	color: #fff;
	cursor: pointer;
}

.title {
	flex: 1;
	text-align: center;
	font-size: 18px;
	color: #fff;
	font-weight: normal;
	margin-right: 40px;
}

.content {
	margin-top: 60px;
	padding: 0 15px 80px;
}

.welcome-card {
	background-color: #fff;
	border-radius: 10px;
	padding: 20px;
	margin-bottom: 15px;
	text-align: center;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.welcome-icon {
	font-size: 36px;
	display: block;
	margin-bottom: 8px;
}

.welcome-text {
	font-size: 16px;
	color: #31c27c;
	font-weight: bold;
	margin-bottom: 6px;
}

.welcome-desc {
	font-size: 13px;
	color: #999;
	line-height: 1.5;
}

.category-grid {
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.category-card {
	display: flex;
	align-items: center;
	background-color: #fff;
	border-radius: 10px;
	padding: 15px;
	cursor: pointer;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
	transition: all 0.2s ease;
}

.category-card:active {
	transform: scale(0.98);
	background-color: #fafafa;
}

.category-icon {
	width: 50px;
	height: 50px;
	border-radius: 10px;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 28px;
	margin-right: 15px;
	flex-shrink: 0;
}

.song-icon {
	background-color: #e8f5e9;
}

.story-icon {
	background-color: #f3e5f5;
}

.guoxue-icon {
	background-color: #fff3e0;
}

.animation-icon {
	background-color: #e3f2fd;
}

.category-info {
	flex: 1;
	min-width: 0;
}

.category-name {
	font-size: 16px;
	color: #333;
	font-weight: bold;
	margin-bottom: 3px;
}

.category-desc {
	font-size: 12px;
	color: #999;
}

.category-arrow {
	margin-left: 10px;
	flex-shrink: 0;
}

.category-arrow .iconfont {
	font-size: 14px;
	color: #ccc;
}
</style>