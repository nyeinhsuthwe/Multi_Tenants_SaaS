type ReviewListProps = {
  reviews: string[]
}

export function ReviewList({ reviews }: ReviewListProps) {
  return (
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      {reviews.map((review) => (
        <div
          key={review}
          className="rounded-2xl border border-pink-200/70 bg-[#fff5f8] px-4 py-3 text-sm text-[#7f4f67] dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300"
        >
          {review}
        </div>
      ))}
    </div>
  )
}
