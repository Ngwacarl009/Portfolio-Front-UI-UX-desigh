import type { IconType } from 'react-icons';
import { DiMongodb, DiPython } from 'react-icons/di';
import {
	FaBootstrap,
	FaGithub,
	FaLinkedinIn,
	FaNodeJs,
	FaReact,
} from 'react-icons/fa';
import { IoLogoFirebase, IoMailOutline } from 'react-icons/io5';
import {
	SiCanvas,
	SiExpress,
	SiGooglephotos,
	SiHtml5,
	SiMysql,
	SiTailwindcss
} from 'react-icons/si';

export type SocialLink = {
	label: string;
	href: string;
	icon: IconType;
	iconColor: string;
	glowColor: string;
};

export type NavButton = {
	label: string;
	href: string;
	className: string;
};

export type TimelineItem = {
	role: string;
	org: string;
	period: string;
	bullets: string[];
};

export type TimelineSection = {
	heading: string;
	items: TimelineItem[];
};

export type TechItem = {
	label: string;
	icon: IconType;
	iconColor: string;
	glowColor: string;
};

export type TechGroup = {
	heading: string;
	items: TechItem[];
};

export const personal = {
	name: 'Carlson',
	fullName: 'Ngwa Carlson',
	title: 'Full Stack Developer / Cybersecurity Specialist / Network Engineer',
	greeting: 'Hi, I am',
	repoUrl: 'https://github.com/Abdullahiqbal2021/portfolio-latest',
	repoStarLabel: '⭐ Star this repo',
	showRepoStar: true,
};

export const socialLinks: SocialLink[] = [
	{
		label: 'GitHub',
		href: 'https://github.com/Ngwacarl009',
		icon: FaGithub,
		iconColor: 'rgba(255, 255, 255, 0.9)',
		glowColor: 'rgba(255, 255, 255, 0.4)',
	},
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/carlson-ngwa-02ba48358/',
		icon: FaLinkedinIn,
		iconColor: 'rgb(0, 160, 220)',
		glowColor: 'rgba(0, 160, 220, 0.6)',
	},
	{
		label: 'Email',
		href: 'carlsonngwa@gmail.com',
		icon: IoMailOutline,
		iconColor: 'rgb(18, 122, 209)',
		glowColor: 'rgba(18, 122, 209, 0.7)',
	},
];

export const navButtons: NavButton[] = [
	{ label: 'About Me', href: '/#about-me', className: 'first' },
	{ label: 'Tech', href: '/#tech-stack', className: 'sec' },
];

export const about = {
	section: { title: 'About', subtitle: 'ME' },
	intro: [
		"👋 Hey, I'm Ngwa Carlson, a Full Stack Developer / Cybersecurity Specialist / Network Engineer.",
		"I've been working with Python and Node for the past three years, building web applications that are fast, scalable and user-friendly.",
		"I like solving problems, learning new things, and experimenting with different technologies. When I'm not coding, I'm probably working on a side project or exploring something new.",
	],
	timeline: [
		{
			heading: 'Experience',
			items: [
				{
					role: 'Full Stack Developer / Cybersecurity Specialist / Network Engineer',
					org: '@Wimetrix',
					period: '2022 - Present',
					bullets: [
						'Contributed significantly to the development of main project Sooperwizer, a pivotal project for automating and optimizing textile processes.',
						'Designed and developed multiple interactive data visualization dashboards.',
						'Built several Android applications using React Native.',
					],
				},
			],
		},
		{
			heading: 'Certification',
			items: [
				{
					role: 'Full Stack Developer / Cybersecurity Specialist / Network Engineer',
					org: 'Coursera, offered by the University of Michigan',
					period: '2025 - 2026',
					bullets: [
						'Earned a Cybersecurity certification from Coursera.',
						'Awarded for securing the top position in class, demonstrating strong skills and commitment.',
					],
				},
			],
		},
		{
			heading: 'Education',
			items: [
				{
					role: 'Bachelor of Science in Information Systems Management (BSCS)',
					org: 'Azimut Higher Institute, Cameroon',
					period: '2022 - 2025',
					bullets: [],
				},
			],
		},
	] satisfies TimelineSection[],
};

export const techStack = {
	section: { title: 'Tech', subtitle: 'SET' },
	groups: [
		{
			heading: 'Core Stack I Work With',
			items: [
				{
					label: 'Python',
					icon: DiPython,
					iconColor: 'rgb(255, 255, 255)',
					glowColor: 'rgba(255, 255, 255, 0.4)',
				},
				{
					label: 'React JS',
					icon: FaReact,
					iconColor: 'rgb(97, 219, 251)',
					glowColor: 'rgba(97, 219, 251, 0.6)',
				},
				{
					label: 'Node JS',
					icon: FaNodeJs,
					iconColor: 'rgb(104, 160, 99)',
					glowColor: 'rgb(104, 160, 99)',
				},
				{
					label: 'HTML & CSS',
					icon: SiHtml5 ,
					iconColor: 'rgb(0, 122, 204)',
					glowColor: 'rgba(0, 122, 204, 0.6)',
				},

				{
					label: 'Express JS',
					icon: SiExpress,
					iconColor: 'rgb(255, 255, 255)',
					glowColor: 'rgba(255, 255, 255, 0.4)',
				},
			],
		},
		{
			heading: 'UI & Styling',
			items: [
				{
					label: 'Canvas UI',
					icon: SiCanvas,
					iconColor: 'rgb(0, 127, 255)',
					glowColor: 'rgba(0, 127, 255, 0.6)',
				},
				{
					label: 'Adobe',
					icon: SiGooglephotos,
					iconColor: 'rgb(255, 255, 255)',
					glowColor: 'rgba(255, 255, 255, 0.4)',
				},
				{
					label: 'Tailwind CSS',
					icon: SiTailwindcss,
					iconColor: 'rgb(6, 182, 212)',
					glowColor: 'rgba(6, 182, 212, 0.7)',
				},
				{
					label: 'Bootstrap',
					icon: FaBootstrap,
					iconColor: 'rgb(125, 17, 248)',
					glowColor: 'rgba(125, 17, 248, 0.75)',
				},
			],
		},
		{
			heading: 'Databases I Use',
			items: [
				{
					label: 'FireBase',
					icon: IoLogoFirebase,
					iconColor: 'rgb(230, 50, 42)',
					glowColor: 'rgba(241, 83, 75, 0.5)',
				},
				{
					label: 'MongoDB',
					icon: DiMongodb,
					iconColor: 'rgb(0, 237, 100)',
					glowColor: 'rgba(0, 237, 100, 0.7)',
				},
				{
					label: 'MySQL',
					icon: SiMysql,
					iconColor: 'rgb(0, 122, 158)',
					glowColor: 'rgba(0, 122, 158, 0.75)',
				},
			],
		},
	] satisfies TechGroup[],
};
