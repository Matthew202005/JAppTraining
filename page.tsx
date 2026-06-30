import { redirect } from 'next/navigation';

export default function Home() {
  // Automatically sends users to login when they visit http://localhost:3000/
  redirect('/login');
}