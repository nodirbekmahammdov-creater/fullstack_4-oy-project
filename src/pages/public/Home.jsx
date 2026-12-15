import hero from '../../assets/images/hero.png'
function Home() {
  return (
    <div>
      <div className="div-home-p1">
        <div className="div-home-p1-a1">
          <h1>Create, Read,Inspire.</h1>
            <div className="div-home-p1-a1-text">
              <p>Discover stories written by amazing people. Share
                your knowledge and inspire others with your unique
                <br />perspective.</p>
            </div> 
          

        </div>

        <div className="div-home-p1-a2">
          <img className='div-home-p1-a2-img' src={hero} alt="" />
        </div>

      </div>
    </div>
  )
}

export default Home
