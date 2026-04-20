<template>
	<div class="statistics-container">
		<div class="header-bar">
			<div class="back-warpper">
				<i class="iconfont icon-zuojiantou back-i" @click="back"></i>
			</div>
			<h2 class="title">数据统计</h2>
		</div>
		
		<div class="content">
			<!-- 模块一：听歌次数前十名 -->
			<div class="section">
				<h3 class="section-title">听歌次数排行榜</h3>
				<div class="table-container">
					<table class="song-table">
						<thead>
							<tr>
								<th>排名</th>
								<th>歌曲名称</th>
								<th>歌手</th>
								<th>播放次数</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="(song, index) in topSongs" :key="index" :class="{'top-three': index < 3}">
								<td class="rank">{{ index + 1 }}</td>
								<td>{{ song.name }}</td>
								<td>{{ song.singer }}</td>
								<td class="count">{{ song.count }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
			
			<!-- 模块二：歌曲类别扇形图 -->
			<div class="section">
				<h3 class="section-title">歌曲类别听歌分布</h3>
				<div id="categoryChart" class="chart"></div>
			</div>
			
			<!-- 模块三：一个月内每天听歌时间 -->
			<div class="section">
				<h3 class="section-title">近30天听歌时间趋势</h3>
				<div id="dailyChart" class="chart"></div>
			</div>
		</div>
	</div>
</template>

<script>
import echarts from 'echarts'

export default {
	name: 'Statistics',
	data() {
		return {
			topSongs: [
				{ name: '起风了', singer: '买辣椒也用券', count: 156 },
				{ name: '晴天', singer: '周杰伦', count: 142 },
				{ name: '光年之外', singer: '邓紫棋', count: 128 },
				{ name: '平凡之路', singer: '朴树', count: 115 },
				{ name: '夜曲', singer: '周杰伦', count: 98 },
				{ name: '稻香', singer: '周杰伦', count: 87 },
				{ name: '告白气球', singer: '周杰伦', count: 76 },
				{ name: '七里香', singer: '周杰伦', count: 65 },
				{ name: '青花瓷', singer: '周杰伦', count: 54 },
				{ name: '演员', singer: '薛之谦', count: 43 }
			],
			categoryChart: null,
			dailyChart: null
		}
	},
	mounted() {
		this.initCategoryChart()
		this.initDailyChart()
		window.addEventListener('resize', this.resizeCharts)
	},
	beforeDestroy() {
		if (this.categoryChart) {
			this.categoryChart.dispose()
		}
		if (this.dailyChart) {
			this.dailyChart.dispose()
		}
		window.removeEventListener('resize', this.resizeCharts)
	},
	methods: {
		back() {
			this.$router.go(-1)
		},
		resizeCharts() {
			if (this.categoryChart) {
				this.categoryChart.resize()
			}
			if (this.dailyChart) {
				this.dailyChart.resize()
			}
		},
		initCategoryChart() {
			this.categoryChart = echarts.init(document.getElementById('categoryChart'))
			
			const option = {
				tooltip: {
					trigger: 'item',
					formatter: '{a} <br/>{b}: {c} ({d}%)'
				},
				legend: {
					orient: 'vertical',
					left: 'left',
					top: 'center'
				},
				series: [
					{
						name: '歌曲类别',
						type: 'pie',
						radius: ['40%', '70%'],
						avoidLabelOverlap: false,
						label: {
							show: false,
							position: 'center'
						},
						emphasis: {
							label: {
								show: true,
								fontSize: 16,
								fontWeight: 'bold'
							}
						},
						labelLine: {
							show: false
						},
						data: [
							{ value: 335, name: '流行', itemStyle: { color: '#31c27c' } },
							{ value: 310, name: '摇滚', itemStyle: { color: '#ff6b35' } },
							{ value: 234, name: '民谣', itemStyle: { color: '#4a90d9' } },
							{ value: 135, name: '古典', itemStyle: { color: '#9b59b6' } },
							{ value: 148, name: '电子', itemStyle: { color: '#f39c12' } },
							{ value: 100, name: '其他', itemStyle: { color: '#95a5a6' } }
						]
					}
				]
			}
			
			this.categoryChart.setOption(option)
		},
		initDailyChart() {
			this.dailyChart = echarts.init(document.getElementById('dailyChart'))
			
			// 生成30天的日期
			const dates = []
			const hours = []
			const now = new Date()
			
			for (let i = 29; i >= 0; i--) {
				const date = new Date(now)
				date.setDate(date.getDate() - i)
				dates.push((date.getMonth() + 1) + '/' + date.getDate())
				// 生成随机听歌时间（1-5小时）
				hours.push(Math.floor(Math.random() * 4) + 1)
			}
			
			const option = {
				tooltip: {
					trigger: 'axis'
				},
				legend: {
					data: ['听歌时长(小时)', '趋势线'],
					top: 0
				},
				grid: {
					left: '3%',
					right: '4%',
					bottom: '3%',
					top: '15%',
					containLabel: true
				},
				xAxis: {
					type: 'category',
					boundaryGap: false,
					data: dates,
					axisLabel: {
						interval: 2
					}
				},
				yAxis: {
					type: 'value',
					name: '小时',
					min: 0
				},
				series: [
					{
						name: '听歌时长(小时)',
						type: 'bar',
						data: hours,
						itemStyle: {
							color: '#31c27c'
						},
						barWidth: '60%'
					},
					{
						name: '趋势线',
						type: 'line',
						data: hours,
						smooth: true,
						itemStyle: {
							color: '#ff6b35'
						},
						lineStyle: {
							width: 2
						}
					}
				]
			}
			
			this.dailyChart.setOption(option)
		}
	}
}
</script>

<style scoped>
.statistics-container {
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

.section {
	background-color: #fff;
	border-radius: 10px;
	padding: 15px;
	margin-bottom: 20px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
	font-size: 16px;
	color: #333;
	margin-bottom: 15px;
	padding-bottom: 10px;
	border-bottom: 1px solid #eee;
	font-weight: bold;
}

/* 表格样式 */
.table-container {
	overflow-x: auto;
}

.song-table {
	width: 100%;
	border-collapse: collapse;
}

.song-table th,
.song-table td {
	padding: 12px 8px;
	text-align: center;
	font-size: 14px;
	border-bottom: 1px solid #f0f0f0;
}

.song-table th {
	background-color: #f8f8f8;
	color: #666;
	font-weight: bold;
}

.song-table tr:hover {
	background-color: #f9f9f9;
}

.song-table .rank {
	font-weight: bold;
	width: 50px;
}

.song-table .top-three .rank {
	color: #ff6b35;
	font-size: 16px;
}

.song-table .count {
	color: #31c27c;
	font-weight: bold;
}

/* 图表样式 */
.chart {
	width: 100%;
	height: 300px;
}
</style>