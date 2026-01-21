/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true, // مهم جداً لـ S3
  images: {
    unoptimized: true, // S3 لا يدعم معالجة الصور تلقائياً
  },
};

export default nextConfig;