<template>
	<div class="song-container">
		<div class="song-header">
			<div class="back-wrapper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">🎵 儿歌乐园</h2>
		</div>
		
		<div class="song-content">
			<div class="age-section">
				<p class="section-label">选择年龄段：</p>
				<div class="age-tabs">
					<div 
						class="age-tab" 
						:class="{active: selectedAge === '0-1'}"
						@click="selectAge('0-1')"
					>0-1岁</div>
					<div 
						class="age-tab" 
						:class="{active: selectedAge === '1-3'}"
						@click="selectAge('1-3')"
					>1-3岁</div>
					<div 
						class="age-tab" 
						:class="{active: selectedAge === '3-6'}"
						@click="selectAge('3-6')"
					>3-6岁</div>
					<div 
						class="age-tab" 
						:class="{active: selectedAge === '6-12'}"
						@click="selectAge('6-12')"
					>6-12岁</div>
				</div>
			</div>
			
			<div class="song-list">
				<div 
					class="song-item" 
					v-for="(song, index) in currentSongs" 
					:key="index"
				>
					<div class="song-cover">
						<span class="cover-emoji">{{ getCoverEmoji(index) }}</span>
					</div>
					<div class="song-info">
						<h4 class="song-name">{{ song.name }}</h4>
						<p class="song-desc">{{ song.desc }}</p>
						<div class="song-tags">
							<span class="song-tag" v-for="(tag, tagIndex) in song.tags" :key="tagIndex">{{ tag }}</span>
						</div>
					</div>
					<div class="song-play">
						<i class="iconfont icon-play_icon"></i>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'ChildrenSong',
	data() {
		return {
			selectedAge: '1-3',
			songData: {
				'0-1': [
					{
						name: '摇篮曲',
						desc: '轻柔舒缓，帮助宝宝安然入睡',
						tags: ['睡前', '轻柔', '经典'],
						emoji: '🌙'
					},
					{
						name: '小星星',
						desc: '简单旋律，适合听觉启蒙',
						tags: ['启蒙', '简单', '经典'],
						emoji: '⭐'
					},
					{
						name: '两只老虎',
						desc: '节奏明快，培养音乐感知',
						tags: ['欢快', '简单', '互动'],
						emoji: '🐯'
					},
					{
						name: '数鸭子',
						desc: '数字启蒙，培养节奏感',
						tags: ['数字', '互动', '可爱'],
						emoji: '🦆'
					}
				],
				'1-3': [
					{
						name: '小兔子乖乖',
						desc: '安全教育，自我保护意识',
						tags: ['安全', '互动', '可爱'],
						emoji: '🐰'
					},
					{
						name: '拔萝卜',
						desc: '团结互助，寓教于乐',
						tags: ['团结', '互动', '经典'],
						emoji: '🥕'
					},
					{
						name: '找朋友',
						desc: '社交启蒙，学会交朋友',
						tags: ['社交', '互动', '欢快'],
						emoji: '👭'
					},
					{
						name: '小毛驴',
						desc: '幽默有趣，培养幽默感',
						tags: ['幽默', '经典', '欢快'],
						emoji: '🫏'
					},
					{
						name: '卖报歌',
						desc: '职业认知，珍惜当下',
						tags: ['认知', '经典', '励志'],
						emoji: '📰'
					}
				],
				'3-6': [
					{
						name: '虫儿飞',
						desc: '优美旋律，培养审美',
						tags: ['优美', '睡前', '审美'],
						emoji: '🐛'
					},
					{
						name: '春天在哪里',
						desc: '季节认知，感受自然',
						tags: ['季节', '自然', '欢快'],
						emoji: '🌸'
					},
					{
						name: '让我们荡起双桨',
						desc: '童年回忆，美好时光',
						tags: ['经典', '美好', '校园'],
						emoji: '🚣'
					},
					{
						name: '上学歌',
						desc: '入学准备，爱上学习',
						tags: ['入学', '励志', '欢快'],
						emoji: '🎒'
					},
					{
						name: '采蘑菇的小姑娘',
						desc: '勤劳教育，热爱劳动',
						tags: ['勤劳', '经典', '欢快'],
						emoji: '🍄'
					},
					{
						name: '小燕子',
						desc: '自然观察，爱护动物',
						tags: ['自然', '经典', '优美'],
						emoji: '🐦'
					}
				],
				'6-12': [
					{
						name: '听妈妈的话',
						desc: '感恩教育，理解父母',
						tags: ['感恩', '励志', '流行'],
						emoji: '👩‍👧'
					},
					{
						name: '阳光总在风雨后',
						desc: '挫折教育，永不放弃',
						tags: ['励志', '成长', '经典'],
						emoji: '🌈'
					},
					{
						name: '蜗牛与黄鹂鸟',
						desc: '坚持就是胜利，不要放弃',
						tags: ['坚持', '励志', '经典'],
						emoji: '🐌'
					},
					{
						name: '隐形的翅膀',
						desc: '自信自强，追逐梦想',
						tags: ['自信', '励志', '成长'],
						emoji: '🪽'
					},
					{
						name: '少年中国说',
						desc: '爱国情怀，少年强则国强',
						tags: ['爱国', '励志', '成长'],
						emoji: '🇨🇳'
					}
				]
			}
		}
	},
	computed: {
		currentSongs() {
			return this.songData[this.selectedAge] || []
		}
	},
	methods: {
		back() {
			this.$router.go(-1)
		},
		selectAge(age) {
			this.selectedAge = age
		},
		getCoverEmoji(index) {
			const emojis = ['🎵', '🎶', '🎼', '🎹', '🎸', '🎺', '🥁', '🪕', '🎻', '🎤']
			return emojis[index % emojis.length]
		}
	}
}
</script>

<style scoped>
.song-container {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: linear-gradient(180deg, #e0f7fa 0%, #b2ebf2 100%);
	overflow-y: auto;
}

.song-header {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 50px;
	background: linear-gradient(90deg, #4ecdc4 0%, #44a08d 100%);
	display: flex;
	align-items: center;
	z-index: 10;
	box-shadow: 0 2px 10px rgba(78, 205, 196, 0.3);
}

.back-wrapper {
	margin-left: 15px;
}

.back-i {
	font-size: 25px;
	color: #fff;
	cursor: pointer;
}

.song-header .title {
	flex: 1;
	text-align: center;
	font-size: 18px;
	color: #fff;
	font-weight: bold;
	margin-right: 40px;
}

.song-content {
	margin-top: 65px;
	padding: 0 15px 80px;
}

.age-section {
	background: rgba(255, 255, 255, 0.95);
	border-radius: 15px;
	padding: 15px;
	margin-bottom: 20px;
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.section-label {
	font-size: 14px;
	color: #666;
	margin-bottom: 12px;
	font-weight: bold;
}

.age-tabs {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
}

.age-tab {
	flex: 1;
	min-width: 60px;
	padding: 10px 15px;
	background: #f5f5f5;
	border-radius: 20px;
	text-align: center;
	font-size: 14px;
	color: #666;
	cursor: pointer;
	transition: all 0.3s ease;
}

.age-tab.active {
	background: linear-gradient(90deg, #4ecdc4 0%, #44a08d 100%);
	color: #fff;
	box-shadow: 0 4px 10px rgba(78, 205, 196, 0.4);
}

.song-list {
	display: flex;
	flex-direction: column;
	gap: 12px;
}

.song-item {
	display: flex;
	align-items: center;
	background: rgba(255, 255, 255, 0.95);
	border-radius: 15px;
	padding: 15px;
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
	transition: all 0.3s ease;
}

.song-item:active {
	transform: scale(0.98);
}

.song-cover {
	width: 60px;
	height: 60px;
	background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
	border-radius: 12px;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 15px;
	flex-shrink: 0;
}

.cover-emoji {
	font-size: 30px;
}

.song-info {
	flex: 1;
	min-width: 0;
}

.song-name {
	font-size: 16px;
	color: #333;
	font-weight: bold;
	margin-bottom: 4px;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.song-desc {
	font-size: 12px;
	color: #999;
	margin-bottom: 8px;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.song-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
}

.song-tag {
	font-size: 10px;
	padding: 3px 8px;
	background: #e0f7fa;
	color: #4ecdc4;
	border-radius: 10px;
}

.song-play {
	width: 40px;
	height: 40px;
	background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-left: 10px;
	flex-shrink: 0;
}

.song-play .iconfont {
	font-size: 16px;
	color: #fff;
	margin-left: 2px;
}
</style>