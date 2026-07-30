import { Link } from "react-router-dom";
import { useScrollTop } from "./lib/useScrollTop";

export default function Error() {
  useScrollTop();
  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        flex
        items-center
        justify-center
        px-5
      "
    >
      <div
        className="
          text-center
        "
      >
        <h1
          className="
            text-[120px]
            sm:text-[160px]
            font-black
            text-[#FF2F6E]
            leading-none
          "
        >
          404
        </h1>

        <h2
          className="
            text-2xl
            sm:text-3xl
            font-bold
            mt-5
          "
        >
          페이지를 찾을 수 없습니다
        </h2>

        <p
          className="
            mt-4
            text-white/60
          "
        >
          존재하지 않는 페이지이거나 삭제된 페이지입니다.
        </p>

        <Link
          to="/"
          className="
            inline-block
            mt-8
            px-8
            py-4
            rounded-xl
            bg-[#FF2F6E]
            font-bold
            hover:bg-[#ff1058]
            transition
          "
        >
          홈으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
