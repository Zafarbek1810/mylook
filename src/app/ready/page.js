'use client';
import Ready from "@/components/Ready";
import { useSearchParams } from 'next/navigation';

export default function Home() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  return (
    <div>
      <Ready sessionId={sessionId} />
    </div>
  );
}

