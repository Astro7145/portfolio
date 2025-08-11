import React from "react";
import "./global.css";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="antialiased">
				<nav className="flex px-[20%] border-b border-gray-300 h-[80px]">
					<div className="w-full border-x border-gray-300"></div>
				</nav>
				<header className="flex px-[20%] border-b border-gray-300 h-[400px]">
					<div className="w-full border-x border-gray-300"></div>
				</header>
				<main className="px-[20%]">{children}</main>
			</body>
		</html>
	);
}
