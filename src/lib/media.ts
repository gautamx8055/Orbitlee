// Public media stays grouped by the supplied asset folders.
export const mediaUrl = (folder: string, file: string) =>
	`/${[folder, file].filter(Boolean).map(encodeURIComponent).join('/')}`;

export type PortfolioItem = {
	src: string;
	label: string;
	category: string;
	client?: string;
	kind: 'image' | 'video';
	poster?: string;
};

const image = (folder: string, file: string, label: string, category: string): PortfolioItem => ({
	src: mediaUrl(folder, file), label, category, kind: 'image',
});
const video = (folder: string, file: string, label: string, category: string, client?: string): PortfolioItem => ({
	src: mediaUrl(folder, file), label, category, client, kind: 'video',
	poster: mediaUrl(folder, file.replace(/\.mp4$/i, '.jpg')),
});

export const portfolioGroups = [
	{
		id: 'ai-videos', label: 'AI Videos',
		description: 'AI films, product reels and UGC creative.',
		items: [
			video('AI Videos', 'ADVC UGC 1.mp4', 'ADVC — AI UGC spot 1', 'AI UGC', 'ADVC'),
			video('AI Videos', 'ADVC UGC 2.mp4', 'ADVC — AI UGC spot 2', 'AI UGC', 'ADVC'),
			video('AI Videos', 'Gaurya Farms Ghee reel .mp4', 'Gaurya Farms Ghee', 'Product reel', 'Gaurya Farms'),
			video('AI Videos', 'Green Exlir Lip Balm UGC.mp4', 'Green Elixir Lip Balm', 'AI UGC', 'Green Elixir'),
			video('AI Videos', 'Aloe vera juice FINAL.mp4', 'Baidyanath Aloe Vera Juice', 'AI product film', 'Baidyanath'),
			video('AI Videos', 'AMLA JUICE FINAL.mp4', 'Baidyanath Amla Juice', 'AI product film', 'Baidyanath'),
			video('AI Videos', 'Mantra Hair Growth.mp4', 'Mantra Hair Growth', 'AI product film', 'Mantra Herbal'),
			video('AI Videos', 'IMG_2429.mp4', 'Baidyanath Shankhpushpi Syrup', 'AI product film', 'Baidyanath'),
		],
	},
	{
		id: 'shoot-edits', label: 'Shoot Edits',
		description: 'On-location shoots, event films and edits from behind the scenes.',
		items: [
			video('Shoot Edits', 'canopies reel 1.mp4', 'Canopies reel', 'Shoot & edit'),
			video('Shoot Edits', 'Event.mp4', 'Event setup film', 'Event coverage'),
			video('Shoot Edits', 'Bts Reel update.mp4', 'Behind the scenes', 'BTS reel'),
			video('Shoot Edits', 'FINALLLL WEdding.mp4', 'Wedding decor film', 'Wedding edit'),
			video('Shoot Edits', 'tents-event-styling.mp4', 'Tents & event styling', 'Shoot & edit'),
			video('Shoot Edits', '1106(2).mp4', 'Event setup highlights', 'Shoot & edit'),
			video('Shoot Edits', 'ddd.mp4', 'Venue transformation', 'Shoot & edit'),
			video('Shoot Edits', 'IMG_6796.mp4', 'On-location film', 'Shoot & edit'),
		],
	},
	{
		id: 'graphics', label: 'Graphics',
		description: 'Brand visuals and campaign graphics.',
		items: [
			image('Graphics', 'Aurix.jpg', 'Aurix smart sunglasses', 'Branding'),
			image('Graphics', 'Aurix2.jpg', 'Aurix style campaign', 'Branding'),
		],
	},
	{
		id: 'exemplaries', label: 'Exemplaries',
		description: 'Sample campaigns and creative explorations across social, advertising and film.',
		items: [
			image('Examplaries', 'Post 1.png', 'Nike basketball ad', 'Social concept'),
			image('Examplaries', 'Post 2.png', 'Ant Esports gaming chair', 'Social concept'),
			image('Examplaries', 'Post 3.png', 'Wildcraft hiking boots', 'Social concept'),
			image('Examplaries', 'Post 4.png', 'Xiaomi TV campaign', 'Social concept'),
			image('Examplaries', 'Post-5.png', 'XGIMI projector campaign', 'Social concept'),
			image('Examplaries', 'SOMANY-STATIC-1.png', 'Somany Alaska Natural tile', 'Ad creative'),
			image('Examplaries', 'SOMANY-STATIC-2.png', 'Somany Elysia hand shower', 'Ad creative'),
			image('Examplaries', 'SOMANY-STATIC-3.png', 'Somany bathware social still', 'Ad creative'),
			image('Examplaries', 'SOMANY-STATIC-4.png', 'Somany Crystalo Black tile', 'Ad creative'),
			image('Examplaries', 'Gym-poster.jpg', 'Gym fitness poster', 'Poster design'),
			image('Examplaries', 'Shoei-Helmet-poster.jpg', 'Shoei helmet campaign', 'Poster design'),
			video('Examplaries', 'BA.mp4', 'BellaVita White Oud', 'Sample commercial'),
			video('Examplaries', 'Horizon RE NEW SAMPLE.mp4', 'Horizon Real Estate', 'Sample commercial'),
		],
	},
];

export const brandLogos = [
	{ name: 'Baidyanath', file: 'baidyanath logo new.png' },
	{ name: '8Ease', file: 'Logo (1).png' },
	{ name: 'Mantra Herbal', file: 'Mantra logo.png', dark: true },
	{ name: 'Dibs Cafe', file: 'dibs logo 2.png' },
	{ name: 'All Set Events', file: 'ALL SET EVENT LOGO.png', dark: true },
	{ name: 'Unacademy', file: 'logo.webp' },
	{ name: 'Aaroham', file: 'LOGO.png' },
	{ name: 'Believers', file: 'Believers logo png.png' },
	{ name: 'Hastakshar', file: '2 (1).png', dark: true },
	{ name: 'DesignToEnterInterior', file: 'WhatsApp Image 2026-11-25 at 11.17.25 PM.jpeg' },
	{ name: 'Cafe Saporo', file: 'cafe-saporo.png' },
].map((brand) => ({ ...brand, src: mediaUrl('Brands Logo Worked With', brand.file) }));

export const mascot = (pose: number) => mediaUrl('Ofbitlee Mascot', `Orbitlee Mascot ${pose}.webp`);
export const showreel = {
	src: '/OrbitleePortfolioAnimation.mp4',
	poster: '/OrbitleePortfolioAnimation.jpg',
};
