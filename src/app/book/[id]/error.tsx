"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error(error.message);
  }, [error]);
  return (
    <div>
      <h1>오류 발생으로 인한 Error 컴포넌트 호출</h1>
      <button onClick={() => reset()}>1번방법 - 다시 시도</button>
      <button onClick={() => window.location.reload()}>
        2번방법 - 다시 시도
      </button>
      <button
        onClick={() => {
          startTransition(() => {
            router.refresh();
            reset();
          });
        }}
      >
        3번방법 - 다시 시도
      </button>
    </div>
  );
}
