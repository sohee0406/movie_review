import { useEffect, useState } from "react";
import { Heart, Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  const [showHeader, setShowHeader] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // 아래로 스크롤
        setShowHeader(false);
      } else {
        // 위로 스크롤
        setShowHeader(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-black/50
        backdrop-blur-md
        transition-transform
        duration-300

        ${showHeader ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div
        className="
          max-w-[1600px]
          mx-auto
          h-[70px]
          lg:h-[80px]
          px-5
          lg:px-20
          xl:px-40
          flex
          items-center
          justify-between
        "
      >
        {/* Logo */}

        <Link
          to="/"
          className="
            text-2xl
            lg:text-3xl
            font-black
            tracking-[0.18em]
            text-white
          "
        >
          MOVIE
        </Link>

        {/* Menu */}

        <div className="flex items-center gap-3">
          <Link
            to="/favorite"
            className="
              w-10
              h-10
              lg:w-11
              lg:h-11
              rounded-full
              bg-[#222326]
              border
              border-[#2F3136]
              flex
              items-center
              justify-center
              text-[#D1D5DB]
              hover:bg-[#FF2F6E]
              hover:border-[#FF2F6E]
              hover:text-white
              transition-all
            "
          >
            <Heart size={20} />
          </Link>

          <Link
            to="/search"
            className="
              w-10
              h-10
              lg:w-11
              lg:h-11
              rounded-full
              bg-[#222326]
              border
              border-[#2F3136]
              flex
              items-center
              justify-center
              text-[#D1D5DB]
              hover:bg-[#FF2F6E]
              hover:border-[#FF2F6E]
              hover:text-white
              transition-all
            "
          >
            <Search size={20} />
          </Link>
        </div>
      </div>
    </header>
  );
}
