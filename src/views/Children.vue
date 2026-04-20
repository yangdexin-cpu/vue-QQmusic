<template>
	<div class="children-container">
		<div class="children-header">
			<div class="back-wrapper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">儿童模式</h2>
		</div>
		
		<div class="children-content">
			<div class="welcome-card">
				<span class="welcome-icon">🎈</span>
				<p class="welcome-text">欢迎来到儿童乐园！</p>
				<p class="welcome-desc">小朋友，这里有好听的儿歌、有趣的故事、经典的国学和精彩的动画哦！</p>
			</div>
			
			<div class="category-grid">
				<div class="category-card song-card" @click="goToSong">
					<div class="category-icon">🎵</div>
					<h3 class="category-name">儿歌</h3>
					<p class="category-desc">好听的儿歌陪伴成长</p>
				</div>
				
				<div class="category-card story-card" @click="goToStory">
					<div class="category-icon">📖</div>
					<h3 class="category-name">故事</h3>
					<p class="category-desc">精彩故事开阔眼界</p>
				</div>
				
				<div class="category-card guoxue-card" @click="goToGuoxue">
					<div class="category-icon">📚</div>
					<h3 class="category-name">国学</h3>
					<p class="category-desc">经典国学启迪智慧</p>
				</div>
				
				<div class="category-card animation-card" @click="goToAnimation">
					<div class="category-icon">🎬</div>
					<h3 class="category-name">动画</h3>
					<p class="category-desc">趣味动画欢乐多</p>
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
	background: linear-gradient(180deg, #ffecd2 0%, #fcb69f 100%);
	overflow-y: auto;
}

.children-header {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 50px;
	background: linear-gradient(90deg, #ff9a56 0%, #ff6b6b 100%);
	display: flex;
	align-items: center;
	z-index: 10;
	box-shadow: 0 2px 10px rgba(255, 107, 107, 0.3);
}

.back-wrapper {
	margin-left: 15px;
}

.back-i {
	font-size: 25px;
	color: #fff;
	cursor: pointer;
}

.children-header .title {
	flex: 1;
	text-align: center;
	font-size: 18px;
	color: #fff;
	font-weight: bold;
	margin-right: 40px;
}

.children-content {
	margin-top: 65px;
	padding: 0 15px 80px;
}

.welcome-card {
	background: rgba(255, 255, 255, 0.9);
	border-radius: 15px;
	padding: 20px;
	margin-bottom: 20px;
	text-align: center;
	box-shadow: 0 4px 15px rgba(255, 107, 107, 0.2);
}

.welcome-icon {
	font-size: 40px;
	display: block;
	margin-bottom: 10px;
}

.welcome-text {
	font-size: 18px;
	color: #ff6b6b;
	font-weight: bold;
	margin-bottom: 8px;
}

.welcome-desc {
	font-size: 14px;
	color: #666;
	line-height: 1.5;
}

.category-grid {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 15px;
}

.category-card {
	width: calc(50% - 8px);
	background: rgba(255, 255, 255, 0.95);
	border-radius: 15px;
	padding: 25px 15px;
	text-align: center;
	cursor: pointer;
	transition: all 0.3s ease;
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.category-card:active {
	transform: scale(0.95);
}

.category-icon {
	font-size: 50px;
	margin-bottom: 12px;
	display: block;
}

.category-name {
	font-size: 18px;
	font-weight: bold;
	margin-bottom: 6px;
}

.category-desc {
	font-size: 12px;
	color: #999;
}

.song-card {
	border-top: 4px solid #4ecdc4;
}

.song-card .category-name {
	color: #4ecdc4;
}

.story-card {
	border-top: 4px solid #a855f7;
}

.story-card .category-name {
	color: #a855f7;
}

.guoxue-card {
	border-top: 4px solid #8b7355;
}

.guoxue-card .category-name {
	color: #8b7355;
}

.animation-card {
	border-top: 4px solid #f472b6;
}

.animation-card .category-name {
	color: #f472b6;
}
</style>