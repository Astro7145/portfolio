import Link from "next/link";
import React from "react";

type Props = {};

export default function TopNavigator({}: Props) {
	return (
		<div className="flex h-full p-4 gap-x-4">
			<TopNavigatorTab text="About me" sectionId="" />
		</div>
	);
}

function TopNavigatorTab({
	text,
	sectionId,
}: {
	text: string;
	sectionId: string;
}) {
	return (
		<Link href={`/#${sectionId}`}>
			<span className="flex items-center justify-center px-4 py-2 text-[20px]/[24px] font-bold text-gray-950 hover:text-blue-600 hover:border-b-2 hover:border-b-blue-600">
				{text}
			</span>
		</Link>
	);
}
