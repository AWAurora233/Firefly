import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// 书签导航页面配置
export const booknavPageConfig: BooknavPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// favicon 自动获取配置
	favicon: {
		// 书签未填写 icon 时，是否自动获取目标站点的 favicon 图标
		enabled: true,

		// favicon 接口地址，{domain} 为占位符，会被替换成目标站点域名
		// 更换接口只需保证地址里含有 {domain}，例如：
		//   https://a.favicon.im/{domain}
		//   https://favicon.im/{domain}
		api: "https://a.favicon.im/{domain}",
	},
};

// 书签导航配置
// 每个数组项是一个分类组，分类组内的 items 是该分类下的书签
export const booknavConfig: BooknavGroup[] = [
	{
		id: "dev",
		name: "开发",
		icon: "material-symbols:code-rounded",
		desc: "写代码时离不开的站点",
		weight: 100,
		items: [
			{
				title: "GitHub",
				url: "https://github.com",
				desc: "全球最大的代码托管平台",
				// icon 字段可以使用 astro-icon 图标库的图标名称
				// 也可以使用图片 URL 和本地图片路径
				// 不填则会通过接口自动获取目标站点的 favicon 图标（需要在上面配置）
				icon: "fa7-brands:github",
				weight: 10,
			},
			{
				title: "MDN Web Docs",
				url: "https://developer.mozilla.org",
				desc: "最权威的 Web 技术文档",
				weight: 9,
			},
			{
				title: "Astro",
				url: "https://astro.build",
				desc: "内容驱动型网站的 Web 框架",
				weight: 8,
			},
			{
				title: "Svelte",
				url: "https://svelte.dev",
				desc: "把组件编译成高效原生 JS 的框架",
				weight: 7,
			},
			{
				title: "Tailwind CSS",
				url: "https://tailwindcss.com",
				desc: "一个功能强大且灵活的 CSS 框架",
				weight: 6,
			},
		],
	},
	{
		id: "opensource",
		name: "项目",
		icon: "material-symbols:code-rounded",
		desc: "好用的开源项目",
		weight: 90,
		items: [
			{
				title: "Firefly",
				url: "https://github.com/CuteLeaf/Firefly",
				desc: "清晰美观的 Astro 个人博客主题模板",
				icon: "/favicon/firefly-32.png",
				weight: 1,
			},
			{
				title: "ClassIsland",
				url: "https://github.com/ClassIsland/ClassIsland",
				desc: "一款功能强、可定制、跨平台，适用于班级多媒体屏幕的课表信息显示工具，可以一目了然地显示各种信息。",
				icon: "https://res.classisland.tech/logo.svg",
				weight: 2,
			},
			{
				title: "函数棋",
				url: "https://shaihai.cn/fnchess",
				desc: "用函数打仗的数学策略游戏。",
				weight: 3,
			},
			{
				title: "Mikutap",
				url: "https://aidn.jp/mikutap/",
				desc: "初音未来版本的通过点击/触摸播放声音并出现变化图案的互动内容。",
				weight: 4,
			},
		],
	},
	{
		id: "design",
		name: "设计",
		icon: "material-symbols:palette-outline-rounded",
		desc: "配色、图标与灵感来源",
		weight: 90,
		items: [
			{
				title: "Iconify",
				url: "https://icon-sets.iconify.design",
				desc: "海量开源图标集合搜索",
				weight: 10,
			},
			{
				title: "iconfont",
				url: "https://www.iconfont.cn",
				desc: "阿里巴巴矢量图标库",
				weight: 9,
			},
		],
	},
	{
		id: "tools",
		name: "工具",
		icon: "material-symbols:build-outline-rounded",
		desc: "顺手的在线小工具",
		weight: 80,
		items: [
			{
				title: "TinyPNG",
				url: "https://tinypng.com",
				desc: "在线压缩 PNG / JPEG 图片",
				weight: 10,
			},
			{
				title: "Squoosh",
				url: "https://squoosh.app",
				desc: "Google 出品的图片压缩与格式转换",
				weight: 9,
			},
			{
				title: "Carbon",
				url: "https://carbon.now.sh",
				desc: "把代码片段生成漂亮的图片",
				weight: 8,
			},
		],
	},
	{
		id: "resources",
		name: "资源",
		icon: "material-symbols:auto-stories-outline-rounded",
		desc: "文档、教程与阅读",
		weight: 70,
		items: [
			{
				title: "Firefly Docs",
				url: "https://docs-firefly.cuteleaf.cn",
				desc: "Firefly 主题模板文档",
				icon: "https://docs-firefly.cuteleaf.cn/logo.png",
				weight: 1,
			},
			{
				title: "夏夜流萤",
				url: "https://blog.cuteleaf.cn",
				desc: "飞萤之火自无梦的长夜亮起",
				weight: 2,
			},
			{
				title: "智教联盟论坛",
				url: "https://forum.smart-teach.cn",
				desc: "智教联盟论坛是全国最大的电教委在线交流社区，始于 2024，由一群有着远大志向的中学生构建。",
				weight: 3,
			},
			{
				title: "电教委员的常用软件下载站",
				url: "https://classsoftwarehub.us.ci",
				desc: "ClassSoftwareHub 是一个面向电教委员的常用软件下载站",
				weight: 4,
			},
			{
				title: "潇然下载站",
				url: "https://dl.xrgzs.top/%E6%99%BA%E8%83%BD%E7%99%BD%E6%9D%BF%E9%95%9C%E5%83%8F",
				desc: "交互式智能白板PC模块系统镜像合集",
				weight: 5,
			},
			{
				title: "开源指北",
				url: "https://gitee.com/opensource-guide/",
				desc: "一份给开源新手的保姆级开源百科",
				weight: 6,
			},
			{
				title: "电教委员指南",
				url: "https://www.cnel.top/",
				desc: "CNEL 收集、审核并组织真实的设备运维与协作经验，帮助每一届电教委员更快上手。",
				weight: 7,
			},
			{
				title: "OK Team",
				url: "https://www.okteam.cn/",
				desc: "一个专注于 PPT OS 作品创作与分享的团队，致力于创作高质量作品，并为创作者提供优质的创作与交流服务",
				weight: 8,
			},
			{
				title: "Hello Nav!",
				url: "https://hello-nav.github.io/",
				desc: "hello-nav 是一个开源导航栏项目，旨在为开发者提供一个简洁、易用且功能强大的导航栏解决方案",
				weight: 9,
			},
		],
	},
];
