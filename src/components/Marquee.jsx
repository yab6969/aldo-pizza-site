export default function Marquee({ items, speed = 26 }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {[...items, ...items].map((item, index) => (
          <span className="marquee-item" key={index}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
