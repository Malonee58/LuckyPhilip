import Head from "next/head";
import Link from "next/link";
import {
	FaTwitter,
	FaInstagram,
	FaEnvelope,
	FaGithub,
	FaLinkedin,
	FaReact,
	FaHtml5,
	FaCss3Alt,
	FaJsSquare,
} from "react-icons/fa";

// Social links
const socialLinks = [
	{ href: "https://twitter.com/Malonee_58", label: "Twitter", icon: FaTwitter },
	{ href: "https://instagram.com/malonee_12", label: "Instagram", icon: FaInstagram },
	{
		href: "https://www.linkedin.com/in/miraclephilip58/",
		label: "LinkedIn",
		icon: FaLinkedin,
	},
	{ href: "https://github.com/Malonee58", label: "GitHub", icon: FaGithub },
	{
		href: "mailto:miraclemalonee58@gmail.com",
		label: "Email",
		icon: FaEnvelope,
	},
];

// Services
const serviceCard = [
	{
		title: "Build responsive user-friendly web interfaces.",
		gradient: "from-orange-400 to-red-500",
		iconColor: "black",
		bgColor: "white",
		textColor: "text-white",
		hoverShadow: "hover:shadow-[0_25px_50px_rgba(255,87,34,0.4)]",
	},
	{
		title: "Turning ideas into reality with React & Next.js.",
		gradient: "from-lime-300 to-green-400",
		iconColor: "white",
		bgColor: "black",
		textColor: "text-black",
		hoverShadow: "hover:shadow-[0_25px_50px_rgba(132,204,22,0.3)]",
	},
];

// Sample projects (replace these with yours)
const projects = [
	{
		title: "Portfolio Website",
		description: "Responsive portfolio with React, Next.js, TailwindCSS.",
		link: "#",
	},
	{
		title: "E-commerce UI",
		description: "Modern e-commerce interface using React & TailwindCSS.",
		link: "#",
	},
	{
		title: "Blog CMS",
		description: "Blog platform with dynamic routing and SSR.",
		link: "#",
	},
];

export default function Home() {
	return (
		<div className="min-h-screen bg-black text-white font-poppins">
			<Head>
				<title>Lucky Philip | Frontend Developer</title>
				<meta
					name="description"
					content="Frontend developer portfolio built with React & Next.js"
				/>
				<link rel="icon" href="/favicon/favicon.ico" />
			</Head>

			<main className="flex flex-col md:flex-row">
				{/* Sidebar */}
				<aside className="md:sticky md:top-0 md:h-screen md:w-1/2 lg:w-2/5 bg-white text-black p-8 md:rounded-r-3xl shadow-lg flex justify-center items-center">
					<div className="flex flex-col items-center text-center space-y-5">
						<div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-1">
							<img
								src="/LUCKY.jpg"
								alt="Lucky Profile Picture"
								className="w-80 h-96 object-cover rounded-2xl"
								loading="lazy"
							/>
						</div>
						<h2 className="text-2xl font-extrabold">Lucky Philip</h2>
						<p className="text-gray-600 max-w-xs">
							Frontend Developer passionate about building modern, user-friendly
							web experiences.
						</p>

						{/* Social Links */}
						<nav aria-label="Social media links">
							<ul className="flex space-x-4 text-orange-500 text-xl">
								{socialLinks.map(({ href, label, icon: Icon }) => (
									<li key={label}>
										<Link
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={label}
											className="transition-transform hover:scale-150"
										>
											<Icon />
										</Link>
									</li>
								))}
							</ul>
						</nav>
					</div>
				</aside>

				{/* Main Content */}
				<section className="w-full md:w-1/2 lg:w-4/5 overflow-y-auto p-8 space-y-20">
					{/* Hero / About */}
					<section id="about" className="text-center sm:text-left">
						<h1 className="text-5xl lg:text-6xl font-extrabold mb-6">
							Hi, I’m Lucky Philip
						</h1>
						<p className="text-gray-400 text-lg leading-relaxed">
							I’m a Frontend Developer who loves crafting modern, intuitive, and
							interactive web interfaces. I combine{" "}
							<strong>React, Next.js</strong>, and <strong>TailwindCSS</strong>{" "}
							to build websites that are fast, accessible, and visually
							stunning. Let’s turn your ideas into reality!
						</p>
					</section>

					{/* Skills */}
					<section id="skills" className="max-w-4xl mx-auto">
						<h2 className="text-4xl font-bold mb-6">Skills</h2>
						<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
							<div className="flex flex-col items-center p-4 bg-white text-black rounded-lg shadow hover:shadow-lg transition">
								<FaHtml5 className="text-orange-500 text-5xl mb-2" />
								<span>HTML5</span>
							</div>
							<div className="flex flex-col items-center p-4 bg-white text-black rounded-lg shadow hover:shadow-lg transition">
								<FaCss3Alt className="text-blue-500 text-5xl mb-2" />
								<span>CSS3</span>
							</div>
							<div className="flex flex-col items-center p-4 bg-white text-black rounded-lg shadow hover:shadow-lg transition">
								<FaJsSquare className="text-yellow-500 text-5xl mb-2" />
								<span>JavaScript</span>
							</div>
							<div className="flex flex-col items-center p-4 bg-white text-black rounded-lg shadow hover:shadow-lg transition">
								<FaReact className="text-sky-500 text-5xl mb-2" />
								<span>React & Next.js</span>
							</div>
						</div>
					</section>

					{/* Services */}
					<section id="services">
						<h2 className="text-4xl font-bold mb-6">What I Do</h2>
						<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
							{serviceCard.map(
								({ title, gradient, textColor, hoverShadow }, idx) => (
									<div
										key={idx}
										className={`group [transform-style:preserve-3d] transition-transform duration-500 hover:rotate-x-[6deg] hover:rotate-y-[6deg] bg-gradient-to-br ${gradient} ${textColor} p-6 rounded-xl relative overflow-hidden backdrop-blur-md bg-opacity-60 border border-white/10 ${hoverShadow}`}
									>
										<h3 className="text-lg font-semibold">{title}</h3>
									</div>
								),
							)}
						</div>
					</section>

					{/* Projects */}
					<section id="projects">
						<h2 className="text-4xl font-bold mb-6">Projects</h2>
						<div className="grid md:grid-cols-2 gap-8">
							{projects.map(({ title, description, link }, idx) => (
								<div
									key={idx}
									className="p-6 bg-white text-black rounded-lg shadow hover:shadow-lg transition"
								>
									<h3 className="text-2xl font-semibold mb-2">{title}</h3>
									<p className="mb-4">{description}</p>
									<a
										href={link}
										target="_blank"
										rel="noopener noreferrer"
										className="text-blue-500 hover:underline"
									>
										View Project
									</a>
								</div>
							))}
						</div>
					</section>

					{/* Contact */}
					<section id="contact" className="max-w-4xl mx-auto">
						<h2 className="text-4xl font-bold mb-6">Contact Me</h2>
						<p className="mb-4">
							I’m open to freelance or full-time opportunities. Let’s build
							something amazing together.
						</p>
						<ul className="space-y-2">
							<li>
								Email:{" "}
								<a
									href="mailto:miraclemalonee58@gmail.com"
									className="text-blue-500 hover:underline"
								>
									miraclemalonee58@gmail.com
								</a>
							</li>
							<li>
								Phone:{" "}
								<a
									href="tel:+2349125383458"
									className="text-blue-500 hover:underline"
								>
									+234 912 538 3458
								</a>
							</li>
						</ul>
					</section>

					{/* Footer */}
					<footer className="text-center text-xs text-gray-500 mt-16">
						Made by <span className="text-orange-400">Lucky Philip</span> |
						Powered by <span className="text-orange-400">Next.js</span>
					</footer>
				</section>
			</main>
		</div>
	);
}
