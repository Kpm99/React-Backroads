import React from 'react'
import Title from './Title'
import {tours} from "../data"
import tour1 from "../images/tour-1.jpeg"
const Tours = () => {
  return (
    <section className="section" id="tours">
      <Title title={"featured"} subtitle={"tours"} />

      <div className="section-center featured-center">
        {tours.map((tour) => {
          const {image} = tour;
          console.log("image",image);
          
          return (
            <article className="tour-card" key={tour.id}>
              <div className="tour-img-container">
                <img src={image} className="tour-img" alt={tour.title} />
                <p className="tour-date">{tour.date}</p>
              </div>
              <div className="tour-info">
                <h4>{tour.title}</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque
                  vitae tempore voluptatum maxime reprehenderit eum quod
                  exercitationem fugit, qui corporis.
                </p>
                <div className="tour-footer">
                  <p>
                    <span><i className="fas fa-map"></i></span> {tour.location}
                  </p>
                  <p>{tour.duration}</p>
                  <p>{tour.cost}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>

  )
}

export default Tours

      