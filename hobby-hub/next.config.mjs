/** @type {import('next').NextConfig} */
const nextConfig = {
	// Help Next.js resolve the correct workspace root when other lockfiles exist on the machine
	outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
