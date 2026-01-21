import { redirect } from 'next/navigation';

export default function RootPage() {
  // هيحول أي حد يدخل على اللينك الرئيسي لـ /ar فوراً
  redirect('/ar');
}