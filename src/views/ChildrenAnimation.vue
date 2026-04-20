<template>
	<div class="animation-container">
		<div class="header-bar">
			<div class="back-warpper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">动画乐园</h2>
		</div>
		
		<div class="content">
			<div class="filter-section">
				<div class="category-tabs">
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'all'}"
						@click="selectCategory('all')"
					>全部</div>
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'classic'}"
						@click="selectCategory('classic')"
					>经典</div>
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'educational'}"
						@click="selectCategory('educational')"
					>益智</div>
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'adventure'}"
						@click="selectCategory('adventure')"
					>冒险</div>
				</div>
			</div>
			
			<div class="animation-grid">
				<div 
					class="animation-card" 
					v-for="(animation, index) in currentAnimations" 
					:key="index"
				>
					<div class="animation-cover">
						<span class="cover-emoji">{{ animation.emoji }}</span>
					</div>
					<div class="animation-info">
						<h4 class="animation-title">{{ animation.title }}</h4>
						<div class="animation-meta">
							<span class="animation-episodes">{{ animation.episodes }}</span>
							<span class="animation-duration">{{ animation.duration }}</span>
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

.filter-section {
	background-color: #fff;
	border-radius: 10px;
	padding: 15px;
	margin-bottom: 15px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.category-tabs {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
}

.category-tab {
	flex: 1;
	min-width: 60px;
	padding: 10px 12px;
	background-color: #f5f5f5;
	border-radius: 20px;
	text-align: center;
	font-size: 13px;
	color: #666;
	cursor: pointer;
	transition: all 0.2s ease;
}

.category-tab.active {
	background-color: #31c27c;
	color: #fff;
}

.animation-grid {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
}

.animation-card {
	width: calc(50% - 6px);
	background-color: #fff;
	border-radius: 10px;
	overflow: hidden;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
	transition: all 0.2s ease;
}

.animation-card:active {
	transform: scale(0.96);
}

.animation-cover {
	height: 100px;
	background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
	display: flex;
	align-items: center;
	justify-content: center;
}

.cover-emoji {
	font-size: 50px;
}

.animation-info {
	padding: 12px;
}

.animation-title {
	font-size: 14px;
	color: #333;
	font-weight: bold;
	margin-bottom: 6px;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.animation-meta {
	display: flex;
	gap: 10px;
	margin-bottom: 6px;
}

.animation-episodes, .animation-duration {
	font-size: 10px;
	color: #999;
}

.animation-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 4px;
}

.animation-tag {
	font-size: 9px;
	padding: 2px 6px;
	background-color: #e8f5e9;
	color: #31c27c;
	border-radius: 10px;
}
</style>