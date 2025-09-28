import React, { Component } from "react";
import Newsitems from "./Newsitems";
import { propTypes } from propTypes;
import Spinner from "./spinner";


export default class News extends Component {
  articles = [];


   static defaultProps = {
    country: "in",
    pagesize: 9,
    category: "general",
  };

  static propTypes = {
    country: propTypes.string.isRequired,
    pagesize: propTypes.number.isRequired,
    category: propTypes.string.isRequired,
  };



  constructor(props) {
    super(props);
    console.log("Hello I am a constructor from news component");
    this.state = {
      articles: [],
      FontFaceSetLoadEvent: false,
      page: 0,
      totalResults: 0,
     
    };
  }

  async componentDidMount() {
    {
      this.setState({loading:true})
    }


    let url =
      `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=0ef28e2f49f74b4cad6e4181266d7a20&page=1&pagesize=${this.props.pagesize}$pagesize=${this.props.pagesize}`;
  
    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      articles: parsedData.articles,
      totalResults: parsedData.totalResults,
      loading: false
    });
  }

  handlePreviousClick = async () => {
    let url =
      `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=0ef28e2f49f74b4cad6e4181266d7a20&page=1&pagesize=${this.props.pagesize}$pagesize=${this.props.pagesize}`;
       {this.setState({loading:true})}
    let data = await fetch(url);
    let parsedData = await data.json();

    
    this.setState({
      page: this.state.page - 1,
      articles: parsedData.articles,
      loading: false

    });
  }

  handlePreviousClick = async () => {
    let url =
      `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=0ef28e2f49f74b4cad6e4181266d7a20&page=1&pagesize=${this.props.pagesize}$pagesize=${this.props.pagesize}`;
    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      page: this.state.page - 1,
      articles: parsedData.articles,
    });
  }


  handleNextClick = async () => {
     let url =
      `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=0ef28e2f49f74b4cad6e4181266d7a20&page=1&pagesize=${this.props.pagesize}$pagesize=${this.props.pagesize}`;
    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      page: this.state.page - 1,
      articles: parsedData.articles,
      loading: false
    });
  
  };

  render() {
    return (
      <>
        <h1 className="text-center text-danger">News Articles</h1>
        this.state.loading && <Spinner/>
        <div className="container m-3">
          <div className="row">
            {this.state.articles &&
              this.state.articles.map((element) => {
                return (
                  <div className="col-md-4" key={element.url}>
                    <Newsitems
                      title={element.title}
                      description={element.description}
                      imageUrl={element.urlToImage}
                      link={element.url}
                      author={element.author}
                      date={element.publishedAt}
                      source={element.source && element.source.name}
                    />
                  </div>
                );
              })}
          </div>

           <div className="d-grid gap-2 d-md-block">
  <button className="btn btn-danger me-md-2" type="button"onClick={this.handlePreviousClick} disabled={this.state.page <= 1}>&laquo;previous</button>
  <button className="btn btn-danger" type="button"onClick={this.handleNextClick} disabled={this.state.page >= Math.ceil(this.state.totalResults / this.props.pagesize)}>&raquo;next</button>
</div>
<br />

      </div>
      </>
    );
  }
}