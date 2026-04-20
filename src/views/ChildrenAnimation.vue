<template>
	<div class="animation-container">
		<div class="animation-header">
			<div class="back-wrapper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">🎬 动画乐园</h2>
			<div class="header-deco">
				<span class="star">⭐</span>
				<span class="star">🌟</span>
				<span class="star">✨</span>
			</div>
		</div>
		
		<div class="animation-content">
			<div class="category-tabs">
				<div 
					class="category-tab" 
					:class="{active: selectedCategory === 'all'}"
					@click="selectCategory('all')"
				>🎀 全部</div>
				<div 
					class="category-tab" 
					:class="{active: selectedCategory === 'classic'}"
					@click="selectCategory('classic')"
				>🏆 经典</div>
				<div 
					class="category-tab" 
					:class="{active: selectedCategory === 'educational'}"
					@click="selectCategory('educational')"
				>📚 益智</div>
				<div 
					class="category-tab" 
					:class="{active: selectedCategory === 'adventure'}"
					@click="selectCategory('adventure')"
				>🗺️ 冒险</div>
			</div>
			
			<div class="animation-grid">
				<div 
					class="animation-card" 
					v-for="(animation, index) in currentAnimations" 
					:key="index"
				>
					<div class="animation-cover">
						<div class="cover-image">
							<span class="cover-emoji">{{ animation.emoji }}</span>
						</div>
						<div class="play-overlay">
							<div class="play-btn">
								<i class="iconfont icon-play_icon"></i>
							</div>
						</div>
					</div>
					<div class="animation-info">
						<h4 class="animation-title">{{ animation.title }}</h4>
						<div class="animation-meta">
							<span class="animation-episodes">📺 {{ animation.episodes }}</span>
							<span class="animation-duration">⏱️ {{ animation.duration }}</span>
						</div>
						<div class="animation-tags">
							<span class="animation-tag" v-for="(tag, tagIndex) in animation.tags" :key="tagIndex">{{ tag }}</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'ChildrenAnimation',
	data() {
		return {
			selectedCategory: 'all',
			animationData: [
				{
					title: '小猪佩奇',
					episodes: '共200+集',
					duration: '每集5分钟',
					tags: ['经典', '亲子', '温馨'],
					emoji: '🐷',
					category: ['classic', 'educational']
				},
				{
					title: '汪汪队立大功',
					episodes: '共100+集',
					duration: '每集12分钟',
					tags: ['冒险', '团队', '救援'],
					emoji: '🐶',
					category: ['adventure', 'educational']
				},
				{
					title: '超级飞侠',
					episodes: '共200+集',
					duration: '每集13分钟',
					tags: ['冒险', '环球', '友爱'],
					emoji: '✈️',
					category: ['adventure', 'educational']
				},
				{
					title: '海底小纵队',
					episodes: '共100+集',
					duration: '每集12分钟',
					tags: ['海洋', '科普', '团队'],
					emoji: '🐙',
					category: ['adventure', 'educational']
				},
				{
					title: '熊出没',
					episodes: '共500+集',
					duration: '每集13分钟',
					tags: ['经典', '幽默', '森林'],
					emoji: '🐻',
					category: ['classic', 'adventure']
				},
				{
					title: '喜羊羊与灰太狼',
					episodes: '共1000+集',
					duration: '每集15分钟',
					tags: ['经典', '幽默', '智慧'],
					emoji: '🐑',
					category: ['classic', 'adventure']
				},
				{
					title: '猪猪侠',
					episodes: '共300+集',
					duration: '每集15分钟',
					tags: ['冒险', '英雄', '童话'],
					emoji: '🐽',
					category: ['adventure', 'classic']
				},
				{
					title: '大头儿子小头爸爸',
					episodes: '共200+集',
					duration: '每集8分钟',
					tags: ['亲子', '家庭', '温馨'],
					emoji: '👨‍👦',
					category: ['classic', 'educational']
				},
				{
					title: '黑猫警长',
					episodes: '共5集',
					duration: '每集20分钟',
					tags: ['经典', '侦探', '怀旧'],
					emoji: '🐱',
					category: ['classic', 'adventure']
				},
				{
					title: '葫芦兄弟',
					episodes: '共13集',
					duration: '每集10分钟',
					tags: ['经典', '怀旧', '英雄'],
					emoji: '🍆',
					category: ['classic', 'adventure']
				},
				{
					title: '哪吒传奇',
					episodes: '共52集',
					duration: '每集20分钟',
					tags: ['神话', '冒险', '励志'],
					emoji: '🏮',
					category: ['adventure', 'classic']
				},
				{
					title: '西游记动画',
					episodes: '共52集',
					duration: '每集22分钟',
					tags: ['神话', '经典', '冒险'],
					emoji: '🐒',
					category: ['classic', 'adventure']
				},
				{
					title: '螺丝钉',
					episodes: '共100+集',
					duration: '每集5分钟',
					tags: ['科普', '益智', '科技'],
					emoji: '🔩',
					category: ['educational']
				},
				{
					title: '百变马丁',
					episodes: '共100+集',
					duration: '每集12分钟',
					tags: ['想象', '冒险', '创意'],
					emoji: '🎩',
					category: ['adventure', 'educational']
				},
				{
					title: '大耳朵图图',
					episodes: '共200+集',
					duration: '每集12分钟',
					tags: ['生活', '家庭', '教育'],
					emoji: '👂',
					category: ['classic', 'educational']
				},
				{
					title: '开心超人',
					episodes: '共500+集',
					duration: '每集12分钟',
					tags: ['英雄', '幽默', '团队'],
					emoji: '⭐',
					category: ['adventure', 'classic']
				}
			]
		}
	},
	computed: {
		currentAnimations() {
			if (this.selectedCategory === 'all') {
				return this.animationData
			}
			return this.animationData.filter(item => item.category.includes(this.selectedCategory))
		}
	},
	methods: {
		back() {
			this.$router.go(-1)
		},
		selectCategory(category) {
			this.selectedCategory = category
		}
	}
}
</script>

<style scoped>
.animation-container {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: linear-gradient(180deg, #fff0f5 0%, #ffe4ec 100%);
	overflow-y: auto;
}

.animation-header {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 50px;
	background: linear-gradient(90deg, #f472b6 0%, #ec4899 100%);
	display: flex;
	align-items: center;
	z-index: 10;
	box-shadow: 0 2px 10px rgba(244, 114, 182, 0.3);
	overflow: hidden;
}

.header-deco {
	position: absolute;
	right: 15px;
	top: 50%;
	transform: translateY(-50%);
	display: flex;
	gap: 5px;
}

.star {
	font-size: 14px;
	animation: twinkle 1.5s ease-in-out infinite;
}

.star:nth-child(2) {
	animation-delay: 0.3s;
}

.star:nth-child(3) {
	animation-delay: 0.6s;
}

@keyframes twinkle {
	0%, 100% { opacity: 1; transform: scale(1); }
	50% { opacity: 0.6; transform: scale(0.8); }
}

.back-wrapper {
	margin-left: 15px;
}

.back-i {
	font-size: 25px;
	color: #fff;
	cursor: pointer;
}

.animation-header .title {
	flex: 1;
	text-align: center;
	font-size: 18px;
	color: #fff;
	font-weight: bold;
	margin-right: 80px;
}

.animation-content {
	margin-top: 65px;
	padding: 0 10px 80px;
}

.category-tabs {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	margin-bottom: 15px;
	background: rgba(255, 255, 255, 0.9);
	padding: 12px;
	border-radius: 15px;
	box-shadow: 0 4px 15px rgba(244, 114, 182, 0.1);
}

.category-tab {
	flex: 1;
	min-width: 60px;
	padding: 8px 12px;
	background: #fff0f5;
	border-radius: 20px;
	text-align: center;
	font-size: 12px;
	color: #ec4899;
	cursor: pointer;
	transition: all 0.3s ease;
	border: 2px solid #fce7f3;
}

.category-tab.active {
	background: linear-gradient(135deg, #f472b6 0%, #ec4899 100%);
	color: #fff;
	box-shadow: 0 4px 10px rgba(244, 114, 182, 0.4);
	border: none;
}

.animation-grid {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
}

.animation-card {
	width: calc(50% - 6px);
	background: rgba(255, 255, 255, 0.95);
	border-radius: 15px;
	overflow: hidden;
	box-shadow: 0 4px 15px rgba(244, 114, 182, 0.1);
	transition: all 0.3s ease;
}

.animation-card:active {
	transform: scale(0.96);
}

.animation-cover {
	position: relative;
	height: 120px;
	background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
}

.cover-image {
	display: flex;
	align-items: center;
	justify-content: center;
}

.cover-emoji {
	font-size: 60px;
}

.play-overlay {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: rgba(0, 0, 0, 0.3);
	display: flex;
	align-items: center;
	justify-content: center;
	opacity: 0;
	transition: all 0.3s ease;
}

.play-btn {
	width: 50px;
	height: 50px;
	background: rgba(255, 255, 255, 0.95);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.play-btn .iconfont {
	font-size: 20px;
	color: #ec4899;
	margin-left: 3px;
}

.animation-info {
	padding: 12px;
}

.animation-title {
	font-size: 14px;
	color: #333;
	font-weight: bold;
	margin-bottom: 8px;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.animation-meta {
	display: flex;
	gap: 12px;
	margin-bottom: 8px;
}

.animation-episodes, .animation-duration {
	font-size: 10px;
	color: #999;
}

.animation-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 5px;
}

.animation-tag {
	font-size: 9px;
	padding: 2px 8px;
	background: #fff0f5;
	color: #ec4899;
	border-radius: 10px;
}
</style>