"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function createReviewAction(formData: FormData) {
  // FormData 원래 타입은 FormDataEntryValue | null이기 때문에 값이 있으면 문자열로 바꿔주기(?.toString)
  const bookId = formData.get("bookId")?.toString();
  const content = formData.get("content")?.toString();
  const author = formData.get("author")?.toString();

  // 폼에 내용이 하나라도 없을 시 빈 리턴으로 실행 방지
  if (!bookId || !content || !author) {
    return;
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_SERVER_URL}/review`,
      { method: "POST", body: JSON.stringify({ bookId, content, author }) },
    );

    console.log(response.status);

    // 댓글작성 후 리스트 새로고침하기
    // revalidatePath(`/book/${bookId}`);
    revalidateTag(`review-list-${bookId}`);
  } catch (err) {
    console.error(err);
    return;
  }
}
