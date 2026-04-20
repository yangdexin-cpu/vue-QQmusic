<template>
	<div class="guoxue-container">
		<div class="header-bar">
			<div class="back-warpper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">国学启蒙</h2>
		</div>
		
		<div class="content">
			<div class="welcome-card">
				<span class="welcome-icon">📚</span>
				<p class="welcome-text">腹有诗书气自华</p>
				<p class="welcome-desc">小朋友，让我们一起走进博大精深的国学世界吧！</p>
			</div>
			
			<div class="filter-section">
				<div class="category-tabs">
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'classic'}"
						@click="selectCategory('classic')"
					>蒙学经典</div>
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'poetry'}"
						@click="selectCategory('poetry')"
					>诗词歌赋</div>
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'history'}"
						@click="selectCategory('history')"
					>历史故事</div>
					<div 
						class="category-tab" 
						:class="{active: selectedCategory === 'idiom'}"
						@click="selectCategory('idiom')"
					>成语典故</div>
				</div>
			</div>
			
			<div class="book-list">
				<div 
					class="book-item" 
					v-for="(book, index) in currentBooks" 
					:key="index"
				>
					<div class="book-cover">
						<span class="cover-emoji">{{ book.emoji }}</span>
					</div>
					<div class="book-info">
						<h4 class="book-title">{{ book.title }}</h4>
						<p class="book-author">作者：{{ book.author }}</p>
						<p class="book-desc">{{ book.desc }}</p>
						<div class="book-tags">
							<span class="book-tag" v-for="(tag, tagIndex) in book.tags" :key="tagIndex">{{ tag }}</span>
						</div>
					</div>
					<div class="book-action">
						<i class="iconfont icon-arrow-right"></i>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'ChildrenGuoxue',
	data() {
		return {
			selectedCategory: 'classic',
			bookData: {
				classic: [
					{
						title: '三字经',
						author: '王应麟',
						desc: '人之初，性本善。性相近，习相远。三字一句，朗朗上口，是儿童启蒙的经典之作。',
						tags: ['启蒙必读', '三字一句', '韵律优美'],
						emoji: '📜'
					},
					{
						title: '百家姓',
						author: '佚名',
						desc: '赵钱孙李，周吴郑王。了解中国姓氏文化，认识更多的汉字。',
						tags: ['姓氏文化', '汉字学习', '简短易记'],
						emoji: '👨‍👩‍👧‍👦'
					},
					{
						title: '千字文',
						author: '周兴嗣',
						desc: '天地玄黄，宇宙洪荒。一千个不同的汉字组成，内涵丰富，文采斐然。',
						tags: ['文采斐然', '千字不重', '内容丰富'],
						emoji: '📖'
					},
					{
						title: '弟子规',
						author: '李毓秀',
						desc: '弟子规，圣人训。首孝悌，次谨信。教导孩子如何为人处世、待人接物。',
						tags: ['行为规范', '品德教育', '实用易学'],
						emoji: '🎓'
					},
					{
						title: '论语',
						author: '孔子及其弟子',
						desc: '学而时习之，不亦说乎？孔子的智慧语录，影响了中国几千年。',
						tags: ['儒家经典', '智慧语录', '人生哲理'],
						emoji: '🎋'
					}
				],
				poetry: [
					{
						title: '唐诗三百首',
						author: '多位诗人',
						desc: '熟读唐诗三百首，不会作诗也会吟。李白、杜甫、白居易等大诗人的精华之作。',
						tags: ['诗仙李白', '诗圣杜甫', '千古名篇'],
						emoji: '🌙'
					},
					{
						title: '宋词精选',
						author: '多位词人',
						desc: '但愿人长久，千里共婵娟。苏轼、李清照、辛弃疾等词人的豪放与婉约。',
						tags: ['豪放派', '婉约派', '长短句'],
						emoji: '🍵'
					},
					{
						title: '元曲赏析',
						author: '关汉卿等',
						desc: '窦娥冤、西厢记，元代戏曲的巅峰之作，展现古代百姓的喜怒哀乐。',
						tags: ['戏曲艺术', '民间故事', '元代文学'],
						emoji: '🎭'
					},
					{
						title: '诗经',
						author: '佚名',
						desc: '关关雎鸠，在河之洲。中国最早的诗歌总集，风雅颂，赋比兴。',
						tags: ['最早诗歌', '风雅颂', '赋比兴'],
						emoji: '🌿'
					}
				],
				history: [
					{
						title: '上下五千年',
						author: '林汉达',
						desc: '从盘古开天辟地到新中国成立，五千年的中华文明史，值得每个孩子了解。',
						tags: ['通史入门', '通俗易懂', '故事性强'],
						emoji: '🏛️'
					},
					{
						title: '史记故事',
						author: '司马迁',
						desc: '史家之绝唱，无韵之离骚。项羽破釜沉舟、勾践卧薪尝胆，一个个精彩的历史故事。',
						tags: ['史家绝唱', '人物传记', '精彩故事'],
						emoji: '📜'
					},
					{
						title: '三国演义',
						author: '罗贯中',
						desc: '桃园三结义、草船借箭、空城计，诸葛亮、曹操、关羽，一个个英雄豪杰。',
						tags: ['四大名著', '英雄豪杰', '智谋故事'],
						emoji: '⚔️'
					},
					{
						title: '水浒传',
						author: '施耐庵',
						desc: '一百零八位好汉，替天行道。武松打虎、鲁智深倒拔垂杨柳，个个都是英雄好汉。',
						tags: ['四大名著', '英雄好汉', '替天行道'],
						emoji: '🗡️'
					}
				],
				idiom: [
					{
						title: '画龙点睛',
						author: '张僧繇',
						desc: '传说张僧繇画了四条龙，但没有画眼睛。后来他给两条龙点上眼睛，龙就飞走了。比喻在关键处用几笔使内容更加传神。',
						tags: ['绘画故事', '关键之处', '传神之笔'],
						emoji: '🐉'
					},
					{
						title: '守株待兔',
						author: '韩非',
						desc: '一个农夫捡到一只撞死在树桩上的兔子，从此天天等着再捡到兔子。比喻不主动努力，而存侥幸心理。',
						tags: ['寓言故事', '侥幸心理', '讽刺幽默'],
						emoji: '🐰'
					},
					{
						title: '愚公移山',
						author: '列子',
						desc: '愚公下定决心移走门前的两座大山，子子孙孙无穷无尽，最终感动了天帝。比喻坚持不懈地改造自然和坚定不移地进行斗争。',
						tags: ['坚持不懈', '子子孙孙', '感天动地'],
						emoji: '⛰️'
					},
					{
						title: '精卫填海',
						author: '山海经',
						desc: '精卫是炎帝的女儿，溺水而亡后变成一只小鸟，每天叼着石头和树枝去填大海。比喻意志坚决，不畏艰难。',
						tags: ['神话传说', '意志坚定', '不畏艰难'],
						emoji: '🌊'
					},
					{
						title: '闻鸡起舞',
						author: '房玄龄',
						desc: '祖逖和刘琨是好朋友，每天听到鸡叫就起床练剑。比喻有志报国的人及时奋起。',
						tags: ['勤奋好学', '有志报国', '及时奋起'],
						emoji: '🐓'
					},
					{
						title: '完璧归赵',
						author: '司马迁',
						desc: '蔺相如带着和氏璧出使秦国，识破了秦王的诡计，最终将和氏璧完好无损地送回赵国。比喻把原物完好地归还本人。',
						tags: ['智勇双全', '不辱使命', '完璧归赵'],
						emoji: '💎'
					}
				]
			}
		}
	},
	computed: {
		currentBooks() {
			return this.bookData[this.selectedCategory] || []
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
.guoxue-container {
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
	padding: 15px;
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
	min-width: 70px;
	padding: 10px 12px;
	background-color: #f5f5f5;
	border-radius: 20px;
	text-align: center;
	font-size: 12px;
	color: #666;
	cursor: pointer;
	transition: all 0.2s ease;
}

.category-tab.active {
	background-color: #31c27c;
	color: #fff;
}

.book-list {
	display: flex;
	flex-direction: column;
	gap: 10px;
}

.book-item {
	display: flex;
	align-items: center;
	background-color: #fff;
	border-radius: 10px;
	padding: 15px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
	transition: all 0.2s ease;
}

.book-item:active {
	transform: scale(0.98);
	background-color: #fafafa;
}

.book-cover {
	width: 50px;
	height: 60px;
	background: linear-gradient(135deg, #8b7355 0%, #a08060 100%);
	border-radius: 6px;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 12px;
	flex-shrink: 0;
}

.cover-emoji {
	font-size: 28px;
}

.book-info {
	flex: 1;
	min-width: 0;
}

.book-title {
	font-size: 15px;
	color: #333;
	font-weight: bold;
	margin-bottom: 3px;
}

.book-author {
	font-size: 11px;
	color: #999;
	margin-bottom: 5px;
}

.book-desc {
	font-size: 12px;
	color: #666;
	line-height: 1.4;
	margin-bottom: 6px;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.book-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 5px;
}

.book-tag {
	font-size: 10px;
	padding: 2px 8px;
	background-color: #f5e6d3;
	color: #8b7355;
	border-radius: 10px;
}

.book-action {
	margin-left: 10px;
	flex-shrink: 0;
}

.book-action .iconfont {
	font-size: 14px;
	color: #ccc;
}
</style>