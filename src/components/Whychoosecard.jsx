
function Whychoosecard({ image, title, text }) {
  return (
    <div className="div-home-p2-lists">
      <div className="why-card-icon">
        <img src={image} alt={title} />
      </div>

      <h3>{title}</h3>

      <p>{text}</p>
    </div>
  )
}

export default Whychoosecard
