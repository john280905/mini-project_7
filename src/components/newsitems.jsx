import React, { Component } from 'react'

export default class newsitems extends Component {
  render() {
    let { title, description, imageUrl, link, author, date, source } = this.props;
    return (
      <div className="container mt-4">
        <div className="card">
          <img src={imageUrl} alt="not found" className="card-mg-top" />

           <div className="card-body">
            <span
              className="badge rounded-pill bg-danger text-light"
              style={{
                display: "flex",
                justifyContent: "flex-end",
                position: "absolute",
                right: "0px",
                top: "0px",
                zIndex: "1",
              }}
            >
              {source}
            </span>
            <h5 className="card-title text-success">{title.split(" ",50).join(" ")}</h5>
            <p className="card-text">{description?description.split("", 200): "No description"}</p>
            <p>By : {author?author: "Anonymous"}</p>
            <hr />
            <p>Published At : {date}</p>
            <a href="" className="btn btn-danger">Read More</a>
          </div>
        </div>
      </div>
    )
  }
}
