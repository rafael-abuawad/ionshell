export interface NavLink {
	label: string;
	href: string;
	external?: boolean;
}

export interface Entry {
	title: string;
	summary: string;
	links?: NavLink[];
}

export interface Section {
	id: string;
	title: string;
	note?: string;
	entries: Entry[];
}

export const navLinks: NavLink[] = [
	{ label: 'GitHub', href: 'https://github.com/rafael-abuawad', external: true },
	{ label: 'X', href: 'https://x.com/rabuawad_', external: true },
	{
		label: 'Articles',
		href: 'https://x.com/rabuawad_/articles',
		external: true,
	},
];

export const sections: Section[] = [
	{
		id: 'bobc',
		title: 'BOBC',
		entries: [
			{
				title: 'BOBC Stablecoin',
				summary:
					'Base Around The World winner — BOB-pegged Vyper CDP stablecoin.',
				links: [
					{
						label: 'GitHub',
						href: 'https://github.com/rafael-abuawad/bobc-stablecoin',
						external: true,
					},
					{
						label: 'Demo',
						href: 'https://bobc-stablecoin.vercel.app/',
						external: true,
					},
					{
						label: 'Devfolio',
						href: 'https://devfolio.co/projects/bobc-0b92',
						external: true,
					},
				],
			},
		],
	},
	{
		id: 'pasanaku',
		title: 'Pasanaku',
		entries: [
			{
				title: 'Pasanaku',
				summary:
					'Trustless rotating savings (ROSCA) with overcollateralization.',
				links: [
					{ label: 'pasanaku.fun', href: 'https://www.pasanaku.fun/', external: true },
					{
						label: 'GitHub',
						href: 'https://github.com/orgs/PasanakuOnchain/repositories',
						external: true,
					},
				],
			},
		],
	},
	{
		id: 'writing',
		title: 'Writing',
		entries: [
			{
				title: 'X Articles',
				summary: 'Technical writing on Solidity, DeFi, and onchain systems.',
				links: [
					{
						label: 'x.com/rabuawad_/articles',
						href: 'https://x.com/rabuawad_/articles',
						external: true,
					},
				],
			},
		],
	},
	{
		id: 'education',
		title: 'Teaching',
		note: 'Ethereum Bolivia organizer',
		entries: [
			{
				title: 'ETH Kipu Guatemala 2024',
				summary:
					'Solidity instructor — online course from beginner to advanced.',
			},
			{
				title: 'ETH Kipu Cochabamba 2025',
				summary:
					'Solidity instructor — in-person cohort, 100+ enrolled and 50 completed; security, gas optimization, and DeFi patterns.',
			},
			{
				title: 'Metacrafters Avalanche Courses',
				summary:
					'Course author — Avalanche Solidity curriculum, 1,550+ students.',
				links: [
					{
						label: 'Course',
						href: 'https://academy.metacrafters.io/courses/avax',
						external: true,
					},
				],
			},
		],
	},
];
