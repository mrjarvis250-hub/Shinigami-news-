import React from 'react'

const NewsItem = (props)=> {
        let { title, description, imgUrl, newsUrl, source } = props;
        return (
            <div className="card my-3" style={{ width: "18rem" }}>
                <img src={!imgUrl ? "https://images.pexels.com/photos/2449452/pexels-photo-2449452.jpeg" : imgUrl} className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{title} <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{zIndex :'1'}}>{source}</span></h5>
                    <p className="card-text">{description}...</p>
                    <a rel="noreferrer" href={newsUrl} target='_blank' className="btn btn-sm btn-dark">Read more</a>
                </div>

            </div>

        )
}

export default NewsItem
