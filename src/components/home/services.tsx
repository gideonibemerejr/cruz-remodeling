"use client";
import React from "react";
import Image from "next/image";

import CabinetIcon from "@/assets/images/Cabinet.png";
import LivingRoomIcon from "@/assets/images/living-room.png";
import BathIcon from "@/assets/images/bath.png";
import HomeIcon from "@/assets/images/home.png";
import LightIcon from "@/assets/images/light.png";
import FlooringIcon from "@/assets/images/flooring.png";

const Services = () => {
	return (
		<section id="services">
			<div className="container">
				<div className="section_header overflow-hidden">
					<p className="subtitle" data-aos="fade-down" data-aos-delay="400">
						Full-Service Home Remodeling
					</p>
					<h2 className="title animateText !normal-case">
						Built to Fit Every Space and Lifestyle
					</h2>
					<p data-aos="fade-up" data-aos-delay="800">
						From quick upgrades to complete renovations, we deliver seamless
						remodeling solutions tailored for any homeowners. Our team handles
						everything from design to execution with craftsmanship and care.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
					<div
						className="card p-7 2xl:p-9 bg-light-blue rounded space-y-4"
						data-aos="fade-up"
						data-aos-delay="400"
					>
						<Image
							src={CabinetIcon}
							alt="Cabinet icon"
							className="max-w-[76px] max-h-[66px]"
						/>
						<h4>Cabinet Installation</h4>
						<p>
							Custom cabinetry crafted to refresh your space and maximize
							storage.
						</p>
					</div>

					<div
						className="card p-7 2xl:p-9 bg-light-blue rounded space-y-4"
						data-aos="fade-up"
						data-aos-delay="600"
					>
						<Image
							src={LivingRoomIcon}
							alt="Living Room icon"
							className="max-w-[76px] max-h-[66px]"
						/>
						<h4>Living Room Remodeling</h4>
						<p>
							Create open, inviting areas perfect for everyday and entertaining.
						</p>
					</div>

					<div
						className="card p-7 2xl:p-9 bg-light-blue rounded space-y-4"
						data-aos="fade-up"
						data-aos-delay="800"
					>
						<Image
							src={BathIcon}
							alt="Bathroom icon"
							className="max-w-[76px] max-h-[66px]"
						/>
						<h4>Bathroom Makeovers</h4>
						<p>Spa-like aesthetics and modern layouts for ultimate comfort.</p>
					</div>

					<div
						className="card p-7 2xl:p-9 bg-light-blue rounded space-y-4"
						data-aos="fade-up"
						data-aos-delay="1000"
					>
						<Image
							src={LightIcon}
							alt="Paint icon"
							className="max-w-[76px] max-h-[66px]"
						/>
						<h4>Interior &amp; Exterior Painting</h4>
						<p>Fresh, clean finishes for every room, and outside too.</p>
					</div>

					<div
						className="card p-7 2xl:p-9 bg-light-blue rounded space-y-4"
						data-aos="fade-up"
						data-aos-delay="1200"
					>
						<Image
							src={FlooringIcon}
							alt="Flooring icon"
							className="max-w-[76px] max-h-[66px]"
						/>
						<h4>Flooring Replacement</h4>
						<p>Durable materials and professional finishes for every room.</p>
					</div>

					<div
						className="card p-7 2xl:p-9 bg-light-blue rounded space-y-4"
						data-aos="fade-up"
						data-aos-delay="1400"
					>
						<Image
							src={HomeIcon}
							alt="Home icon"
							className="max-w-[76px] max-h-[66px]"
						/>
						<h4>Complete Home Overhaul</h4>
						<p>
							Your team. Your vision. Your dream home—rebuilt from the inside
							out.
						</p>
					</div>
				</div>

				{/* Additional Services Lists */}
				<div className="mt-16 grid md:grid-cols-2 gap-8">
					{/* Indoor Remodeling Services */}
					<div
						className="bg-light-blue rounded-lg p-8"
						data-aos="fade-up"
						data-aos-delay="400"
					>
						<h3 className="text-2xl md:text-3xl font-bold text-secondary mb-6">
							Indoor Remodeling
						</h3>
						<ul className="space-y-3 text-lg text-neutral">
							<li>• Interior Painting</li>
							<li>• Sheetrock</li>
							<li>• Flooring</li>
							<li>• Kitchen Remodeling</li>
							<li>• Bathroom Remodeling</li>
							<li>• Bedroom Remodeling</li>
							<li>• Carpentry &amp; Woodwork</li>
							<li>• Related Remodeling</li>
						</ul>
					</div>

					{/* Outdoor Remodeling Services */}
					<div
						className="bg-light-blue rounded-lg p-8"
						data-aos="fade-up"
						data-aos-delay="600"
					>
						<h3 className="text-2xl md:text-3xl font-bold text-secondary mb-6">
							Outdoor Remodeling
						</h3>
						<ul className="space-y-3 text-lg text-neutral">
							<li>• Siding</li>
							<li>• Exterior Painting</li>
							<li>• Power Washing</li>
							<li>• Patios</li>
							<li>• Porches</li>
							<li>• Fences</li>
							<li>• Gazebos</li>
							<li>• Related Remodeling</li>
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Services;
