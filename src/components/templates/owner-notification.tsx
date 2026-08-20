import {
	Button,
	Container,
	Head,
	Html,
	Body,
	Text,
	Hr,
	Section,
} from "@react-email/components";
import * as React from "react";

export type OwnerNotificationProps = {
	firstName: string;
	lastName: string | null;
	email: string | null;
	phoneE164: string | null;
	projectType: string;
	rooms: string | null;
	squareFootage: string | null;
	timeline: string | null;
	budgetRange: string | null;
	message: string;
	acceptedAt: string;
};

const label: React.CSSProperties = {
	fontSize: "16px",
	fontWeight: "600",
	color: "#ffffff",
	margin: "0 0 16px 0",
};

const line: React.CSSProperties = {
	fontSize: "14px",
	color: "#C2D6C9",
	margin: "8px 0",
	lineHeight: "1.5",
};

export default function OwnerNotification({
	firstName,
	lastName,
	email,
	phoneE164,
	projectType,
	rooms,
	squareFootage,
	timeline,
	budgetRange,
	message,
	acceptedAt,
}: OwnerNotificationProps) {
	return (
		<Html>
			<Head />
			<Body
				style={{
					fontFamily:
						"Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
					backgroundColor: "#f9fbf9",
					margin: 0,
					padding: 0,
				}}
			>
				<Container
					style={{
						margin: "40px auto",
						maxWidth: "600px",
						padding: "40px 20px",
						backgroundColor: "#082010",
						borderRadius: "12px",
					}}
				>
					<Section style={{ textAlign: "center", marginBottom: "32px" }}>
						<Text
							style={{
								fontSize: "28px",
								fontWeight: "bold",
								color: "#ffffff",
								margin: "0 0 8px 0",
							}}
						>
							Cruz Remodeling Painting &amp; More
						</Text>
						<Text
							style={{
								fontSize: "18px",
								color: "#3ACF6E",
								fontWeight: "600",
								margin: "0 0 24px 0",
							}}
						>
							New Project Inquiry
						</Text>
					</Section>

					<Hr
						style={{
							border: "none",
							borderTop: "1px solid #C2D6C9",
							margin: "24px 0",
						}}
					/>

					<Section style={{ marginBottom: "24px" }}>
						<Text style={label}>Contact Information</Text>
						<Text style={line}>
							<strong>Name:</strong> {firstName}
							{lastName ? ` ${lastName}` : ""}
						</Text>
						{email ? (
							<Text style={line}>
								<strong>Email:</strong> {email}
							</Text>
						) : null}
						{phoneE164 ? (
							<Text style={line}>
								<strong>Phone:</strong> {phoneE164}
							</Text>
						) : null}
						<Text style={line}>
							<strong>Received:</strong> {acceptedAt}
						</Text>
					</Section>

					<Section style={{ marginBottom: "24px" }}>
						<Text style={label}>Project Information</Text>
						<Text style={line}>
							<strong>Project Type:</strong> {projectType}
						</Text>
						{rooms ? (
							<Text style={line}>
								<strong>Rooms Involved:</strong> {rooms}
							</Text>
						) : null}
						{squareFootage ? (
							<Text style={line}>
								<strong>Approximate Size:</strong> {squareFootage}
							</Text>
						) : null}
						{timeline ? (
							<Text style={line}>
								<strong>Timeline:</strong> {timeline}
							</Text>
						) : null}
						{budgetRange ? (
							<Text style={line}>
								<strong>Budget Range:</strong> {budgetRange}
							</Text>
						) : null}
					</Section>

					<Hr
						style={{
							border: "none",
							borderTop: "1px solid #3ACF6E",
							margin: "24px 0",
						}}
					/>

					<Section style={{ marginBottom: "32px" }}>
						<Text style={label}>Project Details</Text>
						<Text
							style={{
								fontSize: "14px",
								color: "#C2D6C9",
								lineHeight: "1.6",
								backgroundColor: "#1a3a1a",
								padding: "16px",
								borderRadius: "8px",
								border: "1px solid #3ACF6E",
							}}
						>
							{message}
						</Text>
					</Section>

					<Section style={{ textAlign: "center" }}>
						{email ? (
							<Button
								href={`mailto:${email}?subject=Re: Your Cruz Remodeling Project Inquiry`}
								style={{
									backgroundColor: "#3ACF6E",
									color: "#ffffff",
									padding: "12px 24px",
									borderRadius: "8px",
									textDecoration: "none",
									fontWeight: "600",
									fontSize: "14px",
									marginRight: "12px",
									display: "inline-block",
								}}
							>
								Reply by Email
							</Button>
						) : null}
						{phoneE164 ? (
							<Text
								style={{
									fontSize: "14px",
									color: "#ffffff",
									display: "inline-block",
									marginLeft: "12px",
								}}
							>
								<a
									href={`tel:${phoneE164}`}
									style={{ color: "#ffffff", textDecoration: "underline" }}
								>
									Call Client
								</a>
							</Text>
						) : null}
					</Section>

					<Hr
						style={{
							border: "none",
							borderTop: "1px solid #3ACF6E",
							margin: "32px 0 24px 0",
						}}
					/>

					<Section style={{ textAlign: "center" }}>
						<Text style={{ fontSize: "12px", color: "#C2D6C9", margin: "0" }}>
							This inquiry was submitted through the Cruz Remodeling website
							contact form.
						</Text>
					</Section>
				</Container>
			</Body>
		</Html>
	);
}
