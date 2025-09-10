import React from 'react'
import { Badge } from 'react-bootstrap'
import { useEffect, useState } from 'react';
import NewsList from './NewsList';


const News = ({categories}) => {
    const [articles,setArticles] = useState([]);
  useEffect( () => {
   let url= `https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`  ;

   fetch(url) //js to request url
   .then(response => response.json()) //to convert the data from url to json format
   .then(data => setArticles(data.articles))
   .then(err =>console.error("Error is fetching:",err))
   
  },[categories]) 


  return (
    <div>
      <h3 className='text-center mt-4' >Latest <Badge bg='danger' className='mb-2'>News</Badge> </h3>
      {/* Map function to pass all my data in an array */}
      {articles.map((news , index) => {
        return <NewsList key={index}
            title = {news.title}
            description ={news.description}
            src = {news.urlToImage}
            url = {news.url}
        />
      })}
    </div>
  )
}

export default News
