import React, { useMemo, useState } from "react";
import { FiMessageSquare } from "react-icons/fi";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

// format date cho đẹp
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Component hiển thị từng news card
function NewsCard({ item, isLiked, onToggleLike }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {item.isHot && (
          <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-semibold text-red-600">
            🔥 Hot
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="rounded-full bg-zinc-100 px-2 py-1 font-medium text-zinc-700">
            {item.category}
          </span>
          <span>•</span>
          <span>{formatDate(item.date)}</span>
        </div>

        <h3 className="line-clamp-2 text-lg font-semibold text-zinc-900">
          {item.title}
        </h3>
        <p className="line-clamp-3 text-sm text-zinc-600">{item.excerpt}</p>

        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onToggleLike(item.id)}
            className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-zinc-700 transition hover:text-red-600"
            aria-label={isLiked ? "Bỏ tym" : "Thả tym"}
          >
            {isLiked ? (
              <AiFillHeart className="text-xl text-red-600" />
            ) : (
              <AiOutlineHeart className="text-xl" />
            )}
            <span className="text-sm font-medium">{item.likes}</span>
          </button>

          <div className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-zinc-700">
            <FiMessageSquare className="text-lg" />
            <span className="text-sm font-medium">{item.comments}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function NewsPage() {
  const [likedIds, setLikedIds] = useState(new Set());
  const [newsItems, setNewsItems] = useState([
    {
      id: "1",
      title: "Chiến dịch hiến máu mùa thu đạt kỷ lục mới",
      excerpt:
        "Hàng ngàn người tham gia hiến máu trong chiến dịch mùa thu, đóng góp hàng chục nghìn đơn vị máu giúp các bệnh viện.",
      imageUrl:
        "https://images.unsplash.com/photo-1516542076529-1ea3854896e1?q=80&w=2069&auto=format&fit=crop",
      category: "Cộng đồng",
      date: "2025-09-14T09:00:00Z",
      likes: 324,
      comments: 58,
      isHot: true,
    },
    {
      id: "2",
      title: "Cập nhật hướng dẫn an toàn khi hiến máu",
      excerpt:
        "Bộ Y tế ban hành khuyến cáo mới về an toàn trong quá trình hiến máu, nhấn mạnh kiểm tra sức khỏe và dinh dưỡng trước-hiến.",
      imageUrl:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2069&auto=format&fit=crop",
      category: "Sức khỏe",
      date: "2025-09-20T08:15:00Z",
      likes: 210,
      comments: 33,
      isHot: true,
    },
    {
      id: "3",
      title: "Kết nối ngân hàng máu toàn quốc qua nền tảng số",
      excerpt:
        "Hệ thống chia sẻ dữ liệu ngân hàng máu giúp phân bổ nguồn máu hiệu quả hơn giữa các địa phương.",
      imageUrl:
        "https://images.unsplash.com/photo-1512745388687-bb348f82c33c?q=80&w=2070&auto=format&fit=crop",
      category: "Công nghệ",
      date: "2025-09-25T14:50:00Z",
      likes: 298,
      comments: 41,
      isHot: true,
    },
    {
      id: "4",
      title: "Ngày hội hiến máu tại các trường đại học",
      excerpt:
        "Hơn 5.000 sinh viên tham gia hiến máu trong tuần lễ nhân ái do các trường phối hợp tổ chức.",
      imageUrl:
        "https://images.unsplash.com/photo-1531297484081-80022131f5a1?q=80&w=2070&auto=format&fit=crop",
      category: "Giáo dục",
      date: "2025-09-12T10:30:00Z",
      likes: 112,
      comments: 12,
      isHot: false,
    },
    {
      id: "5",
      title: "Câu chuyện người hiến máu 50 lần",
      excerpt:
        "Anh Minh chia sẻ hành trình hiến máu hơn 10 năm, lan tỏa thông điệp cho đi là còn mãi.",
      imageUrl:
        "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=2070&auto=format&fit=crop",
      category: "Truyền cảm hứng",
      date: "2025-09-07T07:45:00Z",
      likes: 175,
      comments: 26,
      isHot: false,
    },
    {
      id: "6",
      title: "Lịch lưu động xe hiến máu trong tháng 10",
      excerpt:
        "Xe lưu động sẽ có mặt tại 12 quận huyện, tạo thuận tiện cho người dân đăng ký hiến máu.",
      imageUrl:
        "https://images.unsplash.com/photo-1465447142348-e9952c393450?q=80&w=2069&auto=format&fit=crop",
      category: "Sự kiện",
      date: "2025-09-28T16:10:00Z",
      likes: 89,
      comments: 9,
      isHot: false,
    },
    {
      id: "7",
      title: "Tập huấn kỹ năng cho điều phối viên ngân hàng máu",
      excerpt:
        "Khóa tập huấn chuyên sâu giúp nâng cao năng lực điều phối và quản lý nguồn máu.",
      imageUrl:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070&auto=format&fit=crop",
      category: "Đào tạo",
      date: "2025-09-18T11:20:00Z",
      likes: 67,
      comments: 7,
      isHot: false,
    },
    {
      id: "8",
      title: "Ra mắt cổng đăng ký hiến máu trực tuyến",
      excerpt:
        "Người dân có thể đăng ký hiến máu và nhận thông báo tự động qua SMS.",
      imageUrl:
        "https://images.unsplash.com/photo-1474631245212-32dc3c8310c6?q=80&w=2070&auto=format&fit=crop",
      category: "Thông báo",
      date: "2025-09-30T09:05:00Z",
      likes: 132,
      comments: 19,
      isHot: false,
    },
  ]);

  // Lấy top 3 hot news (nhiều like + comments)
  const hottestNews = useMemo(() => {
    const sorted = [...newsItems].sort(
      (a, b) => b.likes + b.comments - (a.likes + a.comments)
    );
    return sorted.slice(0, 3);
  }, [newsItems]);

  // Lấy 5 bài mới nhất
  const recentPosts = useMemo(() => {
    const sorted = [...newsItems].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return sorted.slice(0, 5);
  }, [newsItems]);

  // Toggle like
  const handleToggleLike = (id) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      const willLike = !next.has(id);
      if (willLike) {
        next.add(id);
      } else {
        next.delete(id);
      }
      setNewsItems((items) =>
        items.map((it) =>
          it.id === id
            ? { ...it, likes: Math.max(0, it.likes + (willLike ? 1 : -1)) }
            : it
        )
      );
      return next;
    });
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900"> Tin tức</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Cập nhật mới nhất từ cộng đồng hiến máu
          </p>
        </div>
      </header>

      {/* Hot news */}
      <section aria-labelledby="hot-news" className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="hot-news"
            className="text-lg font-semibold text-zinc-900"
          >
            🔥 Hot nhất hôm nay
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {hottestNews.map((item, index) => (
            <NewsCard
              key={item.id}
              item={item}
              isLiked={likedIds.has(item.id)}
              onToggleLike={handleToggleLike}
            />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* All news */}
        <section aria-labelledby="all-news" className="lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="all-news" className="text-lg font-semibold text-zinc-900">
              🗂️ Tất cả bài viết
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {newsItems.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                isLiked={likedIds.has(item.id)}
                onToggleLike={handleToggleLike}
              />
            ))}
          </div>
        </section>

        {/* Recent posts */}
        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-base font-semibold text-zinc-900">
              🆕 Bài mới
            </h3>
            <ul className="flex flex-col gap-4">
              {recentPosts.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-16 w-24 flex-none rounded-md object-cover"
                  />
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-sm font-medium text-zinc-900">
                      {item.title}
                    </p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-zinc-600">
                      <span>{formatDate(item.date)}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <AiFillHeart className="text-red-500" /> {item.likes}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiMessageSquare /> {item.comments}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
