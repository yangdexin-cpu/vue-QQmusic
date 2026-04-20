<template>
	<div class="story-container">
		<div class="story-header">
			<div class="back-wrapper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">📖 故事王国</h2>
		</div>
		
		<div class="story-content">
			<div class="filter-section">
				<div class="filter-item">
					<p class="section-label">选择年龄段：</p>
					<div class="filter-tabs">
						<div 
							class="filter-tab" 
							:class="{active: selectedAge === '0-3'}"
							@click="selectAge('0-3')"
						>0-3岁</div>
						<div 
							class="filter-tab" 
							:class="{active: selectedAge === '3-6'}"
							@click="selectAge('3-6')"
						>3-6岁</div>
						<div 
							class="filter-tab" 
							:class="{active: selectedAge === '6-9'}"
							@click="selectAge('6-9')"
						>6-9岁</div>
						<div 
							class="filter-tab" 
							:class="{active: selectedAge === '9-12'}"
							@click="selectAge('9-12')"
						>9-12岁</div>
					</div>
				</div>
				
				<div class="filter-item">
					<p class="section-label">选择故事类别：</p>
					<div class="filter-tabs">
						<div 
							class="filter-tab category-tab" 
							:class="{active: selectedCategory === 'fairy'}"
							@click="selectCategory('fairy')"
						>🏰 童话</div>
						<div 
							class="filter-tab category-tab" 
							:class="{active: selectedCategory === 'fable'}"
							@click="selectCategory('fable')"
						>🦊 寓言</div>
						<div 
							class="filter-tab category-tab" 
							:class="{active: selectedCategory === 'idiom'}"
							@click="selectCategory('idiom')"
						>📜 成语</div>
						<div 
							class="filter-tab category-tab" 
							:class="{active: selectedCategory === 'science'}"
							@click="selectCategory('science')"
						>🔬 科普</div>
						<div 
							class="filter-tab category-tab" 
							:class="{active: selectedCategory === 'sleep'}"
							@click="selectCategory('sleep')"
						>🌙 睡前</div>
					</div>
				</div>
			</div>
			
			<div class="story-list">
				<div 
					class="story-item" 
					v-for="(story, index) in currentStories" 
					:key="index"
				>
					<div class="story-cover">
						<span class="cover-emoji">{{ story.emoji }}</span>
					</div>
					<div class="story-info">
						<h4 class="story-title">{{ story.title }}</h4>
						<p class="story-preview">{{ story.preview }}</p>
						<div class="story-meta">
							<span class="story-duration">⏱️ {{ story.duration }}</span>
							<span class="story-level">⭐ {{ story.level }}</span>
						</div>
					</div>
					<div class="story-action">
						<span class="action-text">播放</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'ChildrenStory',
	data() {
		return {
			selectedAge: '3-6',
			selectedCategory: 'fairy',
			storyData: {
				'0-3': {
					fairy: [
						{
							title: '小红帽',
							preview: '一个可爱的小女孩，戴着红色的帽子去看望外婆...',
							duration: '约5分钟',
							level: '简单',
							emoji: '🧒'
						},
						{
							title: '三只小猪',
							preview: '三只可爱的小猪，各自建造自己的房子...',
							duration: '约6分钟',
							level: '简单',
							emoji: '🐷'
						},
						{
							title: '拔萝卜',
							preview: '老爷爷种了一个大萝卜，大家一起来拔萝卜...',
							duration: '约4分钟',
							level: '简单',
							emoji: '🥕'
						}
					],
					fable: [
						{
							title: '龟兔赛跑',
							preview: '慢吞吞的乌龟和骄傲的兔子比赛跑...',
							duration: '约5分钟',
							level: '简单',
							emoji: '🐢'
						},
						{
							title: '狼来了',
							preview: '一个放羊的孩子，喜欢说谎开玩笑...',
							duration: '约4分钟',
							level: '简单',
							emoji: '🐺'
						}
					],
					idiom: [
						{
							title: '画蛇添足',
							preview: '几个人比赛画蛇，谁画得好谁喝酒...',
							duration: '约3分钟',
							level: '简单',
							emoji: '🐍'
						}
					],
					science: [
						{
							title: '为什么天是蓝色的',
							preview: '抬头看看天空，为什么它是蓝色的呢...',
							duration: '约4分钟',
							level: '简单',
							emoji: '☁️'
						}
					],
					sleep: [
						{
							title: '晚安，小月亮',
							preview: '小月亮挂在天上，陪着小朋友们睡觉...',
							duration: '约3分钟',
							level: '简单',
							emoji: '🌙'
						},
						{
							title: '星星眨眼睛',
							preview: '天上的星星一闪一闪，好像在眨眼睛...',
							duration: '约3分钟',
							level: '简单',
							emoji: '⭐'
						}
					]
				},
				'3-6': {
					fairy: [
						{
							title: '灰姑娘',
							preview: '一个善良的女孩，被继母和姐姐欺负，后来遇到了王子...',
							duration: '约10分钟',
							level: '中等',
							emoji: '👸'
						},
						{
							title: '白雪公主',
							preview: '美丽的白雪公主，遇到了七个可爱的小矮人...',
							duration: '约12分钟',
							level: '中等',
							emoji: '🍎'
						},
						{
							title: '睡美人',
							preview: '公主被诅咒沉睡一百年，直到王子的吻唤醒她...',
							duration: '约8分钟',
							level: '中等',
							emoji: '💤'
						},
						{
							title: '拇指姑娘',
							preview: '一个只有拇指大小的姑娘，经历了奇妙的冒险...',
							duration: '约9分钟',
							level: '中等',
							emoji: '🌸'
						}
					],
					fable: [
						{
							title: '狐狸和乌鸦',
							preview: '狡猾的狐狸，用花言巧语骗走了乌鸦嘴里的肉...',
							duration: '约5分钟',
							level: '中等',
							emoji: '🦊'
						},
						{
							title: '农夫和蛇',
							preview: '好心的农夫救了冻僵的蛇，结果却被蛇咬了...',
							duration: '约4分钟',
							level: '中等',
							emoji: '🐍'
						},
						{
							title: '乌鸦喝水',
							preview: '一只口渴的乌鸦，用聪明的方法喝到了瓶子里的水...',
							duration: '约4分钟',
							level: '中等',
							emoji: '🫙'
						}
					],
					idiom: [
						{
							title: '守株待兔',
							preview: '一个农夫捡到一只撞死的兔子，后来天天等着...',
							duration: '约5分钟',
							level: '中等',
							emoji: '🐰'
						},
						{
							title: '掩耳盗铃',
							preview: '一个小偷偷铃铛，以为捂住自己耳朵别人就听不到...',
							duration: '约4分钟',
							level: '中等',
							emoji: '🔔'
						},
						{
							title: '刻舟求剑',
							preview: '一个楚国人把剑掉进河里，在船上刻记号...',
							duration: '约4分钟',
							level: '中等',
							emoji: '⚔️'
						}
					],
					science: [
						{
							title: '恐龙为什么会灭绝',
							preview: '很久很久以前，地球上生活着很多恐龙，后来它们去哪了...',
							duration: '约6分钟',
							level: '中等',
							emoji: '🦖'
						},
						{
							title: '为什么会下雨',
							preview: '天上的云里藏着什么秘密，为什么会下雨呢...',
							duration: '约5分钟',
							level: '中等',
							emoji: '🌧️'
						}
					],
					sleep: [
						{
							title: '彼得潘',
							preview: '一个永远不会长大的男孩，带着温蒂去梦幻岛冒险...',
							duration: '约15分钟',
							level: '中等',
							emoji: '🧚'
						},
						{
							title: '小王子',
							preview: '一个来自小星球的王子，在宇宙中旅行的故事...',
							duration: '约12分钟',
							level: '中等',
							emoji: '🤴'
						}
					]
				},
				'6-9': {
					fairy: [
						{
							title: '绿野仙踪',
							preview: '小女孩多萝西被龙卷风卷走，来到了神奇的奥兹国...',
							duration: '约20分钟',
							level: '较难',
							emoji: '🌪️'
						},
						{
							title: '爱丽丝梦游仙境',
							preview: '爱丽丝掉进兔子洞，来到了一个奇妙的世界...',
							duration: '约18分钟',
							level: '较难',
							emoji: '🐇'
						}
					],
					fable: [
						{
							title: '井底之蛙',
							preview: '一只住在井底的青蛙，以为天只有井口那么大...',
							duration: '约5分钟',
							level: '较难',
							emoji: '🐸'
						},
						{
							title: '黔驴技穷',
							preview: '贵州的驴子，被老虎慢慢摸清了底细...',
							duration: '约5分钟',
							level: '较难',
							emoji: '🫏'
						}
					],
					idiom: [
						{
							title: '胸有成竹',
							preview: '一个画家画竹子之前，心里已经有了竹子的样子...',
							duration: '约5分钟',
							level: '较难',
							emoji: '🎋'
						},
						{
							title: '四面楚歌',
							preview: '项羽被刘邦包围，听到四面都是楚地的歌声...',
							duration: '约6分钟',
							level: '较难',
							emoji: '⚔️'
						}
					],
					science: [
						{
							title: '宇宙是怎么形成的',
							preview: '很久很久以前，宇宙是什么样子的？大爆炸是什么...',
							duration: '约8分钟',
							level: '较难',
							emoji: '🌌'
						},
						{
							title: '为什么会有四季',
							preview: '一年为什么会有春夏秋冬四个季节呢...',
							duration: '约6分钟',
							level: '较难',
							emoji: '🍂'
						}
					],
					sleep: [
						{
							title: '尼尔斯骑鹅旅行记',
							preview: '调皮的尼尔斯变小了，骑着大白鹅开始了奇妙的旅行...',
							duration: '约25分钟',
							level: '较难',
							emoji: '🦢'
						}
					]
				},
				'9-12': {
					fairy: [
						{
							title: '哈利波特与魔法石',
							preview: '一个孤儿男孩，发现自己是个巫师，去魔法学校上学...',
							duration: '约30分钟',
							level: '困难',
							emoji: '🧙'
						},
						{
							title: '纳尼亚传奇',
							preview: '四个孩子通过衣柜，进入了神奇的纳尼亚世界...',
							duration: '约25分钟',
							level: '困难',
							emoji: '🦁'
						}
					],
					fable: [
						{
							title: '愚公移山',
							preview: '一个老人决心移走门前的两座大山...',
							duration: '约6分钟',
							level: '困难',
							emoji: '⛰️'
						}
					],
					idiom: [
						{
							title: '闻鸡起舞',
							preview: '祖逖和刘琨听到鸡叫就起床练剑...',
							duration: '约5分钟',
							level: '困难',
							emoji: '🐓'
						},
						{
							title: '卧薪尝胆',
							preview: '勾践每天睡在柴草上，尝苦胆来激励自己...',
							duration: '约6分钟',
							level: '困难',
							emoji: '💪'
						}
					],
					science: [
						{
							title: '黑洞是什么',
							preview: '宇宙中最神秘的黑洞，连光都逃不出去...',
							duration: '约10分钟',
							level: '困难',
							emoji: '🕳️'
						},
						{
							title: '人工智能会思考吗',
							preview: '机器人会不会真的像人一样思考呢...',
							duration: '约8分钟',
							level: '困难',
							emoji: '🤖'
						}
					],
					sleep: [
						{
							title: '西游记精选',
							preview: '唐僧师徒四人，西天取经的精彩故事...',
							duration: '约30分钟',
							level: '困难',
							emoji: '🐒'
						}
					]
				}
			}
		}
	},
	computed: {
		currentStories() {
			const ageData = this.storyData[this.selectedAge]
			if (ageData && ageData[this.selectedCategory]) {
				return ageData[this.selectedCategory]
			}
			return []
		}
	},
	methods: {
		back() {
			this.$router.go(-1)
		},
		selectAge(age) {
			this.selectedAge = age
		},
		selectCategory(category) {
			this.selectedCategory = category
		}
	}
}
</script>

<style scoped>
.story-container {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: linear-gradient(180deg, #f3e8ff 0%, #e9d5ff 100%);
	overflow-y: auto;
}

.story-header {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 50px;
	background: linear-gradient(90deg, #a855f7 0%, #7c3aed 100%);
	display: flex;
	align-items: center;
	z-index: 10;
	box-shadow: 0 2px 10px rgba(168, 85, 247, 0.3);
}

.back-wrapper {
	margin-left: 15px;
}

.back-i {
	font-size: 25px;
	color: #fff;
	cursor: pointer;
}

.story-header .title {
	flex: 1;
	text-align: center;
	font-size: 18px;
	color: #fff;
	font-weight: bold;
	margin-right: 40px;
}

.story-content {
	margin-top: 65px;
	padding: 0 15px 80px;
}

.filter-section {
	background: rgba(255, 255, 255, 0.95);
	border-radius: 15px;
	padding: 15px;
	margin-bottom: 20px;
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.filter-item {
	margin-bottom: 15px;
}

.filter-item:last-child {
	margin-bottom: 0;
}

.section-label {
	font-size: 14px;
	color: #666;
	margin-bottom: 12px;
	font-weight: bold;
}

.filter-tabs {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

.filter-tab {
	padding: 8px 14px;
	background: #f5f5f5;
	border-radius: 15px;
	text-align: center;
	font-size: 13px;
	color: #666;
	cursor: pointer;
	transition: all 0.3s ease;
}

.filter-tab.active {
	background: linear-gradient(90deg, #a855f7 0%, #7c3aed 100%);
	color: #fff;
	box-shadow: 0 4px 10px rgba(168, 85, 247, 0.4);
}

.category-tab {
	font-size: 12px;
	padding: 8px 12px;
}

.story-list {
	display: flex;
	flex-direction: column;
	gap: 12px;
}

.story-item {
	display: flex;
	align-items: center;
	background: rgba(255, 255, 255, 0.95);
	border-radius: 15px;
	padding: 15px;
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
	transition: all 0.3s ease;
}

.story-item:active {
	transform: scale(0.98);
}

.story-cover {
	width: 70px;
	height: 70px;
	background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%);
	border-radius: 12px;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 15px;
	flex-shrink: 0;
}

.cover-emoji {
	font-size: 35px;
}

.story-info {
	flex: 1;
	min-width: 0;
}

.story-title {
	font-size: 16px;
	color: #333;
	font-weight: bold;
	margin-bottom: 6px;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.story-preview {
	font-size: 12px;
	color: #999;
	margin-bottom: 8px;
	line-height: 1.4;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.story-meta {
	display: flex;
	gap: 15px;
}

.story-duration, .story-level {
	font-size: 11px;
	color: #a855f7;
}

.story-action {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-left: 10px;
	flex-shrink: 0;
}

.action-text {
	font-size: 12px;
	color: #a855f7;
	font-weight: bold;
	padding: 8px 16px;
	border: 2px solid #a855f7;
	border-radius: 20px;
}
</style>