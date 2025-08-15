import React from "react";
import "./global.css";
import TopNavigator from "src/components/tabs/TopNavigator";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="antialiased">
				<nav className="flex px-[20%] border-b border-gray-300 h-[80px]">
					<div className="w-full border-gray-300 border-x">
						<TopNavigator />
					</div>
				</nav>
				<header className="flex px-[20%] border-b border-gray-300 h-[400px]">
					<div className="w-full border-gray-300 border-x"></div>
				</header>
				<main className="px-[20%]">{children}</main>
			</body>
		</html>
	);
}
