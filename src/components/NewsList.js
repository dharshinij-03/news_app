import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import myImage from '../newsimg.png';
const NewsList = ({title,description,src,url}) => {
  return (
   <Card  className='mb-3 d-inline-block mx-3 my-3 px-3 py-3'style={{maxWidth:'345px'}}>
      <Card.Img style={{height:'200px',width:'300px'}}variant="top" src={src ? src : myImage} />
      <Card.Body>
        <Card.Title style={{fontSize:'25px'}}>{title.slice(0,60)}</Card.Title>
        <Card.Text>
         {description ? description.slice(0,50) : "Apple's massive U.S. investment announcement comes"}
        </Card.Text>
        <Button variant="primary" href={url}>Read More</Button>
      </Card.Body>
    </Card>
  )
}

export default NewsList
