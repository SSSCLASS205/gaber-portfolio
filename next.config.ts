/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true, 
  images: {
    unoptimized: true, // S3 لا  معالجة الصور تلقائياً
  },
};

export default nextConfig;