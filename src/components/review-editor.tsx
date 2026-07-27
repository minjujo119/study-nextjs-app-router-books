import style from "./reivew-editor.module.css";
import { createReviewAction } from "@/actions/create-review.action";

export default function ReviewEditor({ bookId }: { bookId: string }) {
  return (
    <section>
      <form className={style.form_container} action={createReviewAction}>
        {/* 아래 bookId input태그는 서버액션에 bookId값을 넘겨주기 위한 트릭 */}
        <input required name="bookId" value={bookId} hidden readOnly />
        <textarea required name="content" placeholder="리뷰내용" />
        <div className={style.submit_container}>
          <input required name="author" placeholder="작성자" />
          <button type="submit">작성하기</button>
        </div>
      </form>
    </section>
  );
}
