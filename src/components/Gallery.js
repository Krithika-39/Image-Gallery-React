import farm from "../assets/images/farmhouse.jpg"
import pottery from "../assets/images/pottery.jpg"
import nature from "../assets/images/naturelove.jpg"
import sculpture from "../assets/images/sculpture.jpg"
import dance from "../assets/images/dance.jpg"
import sunrise from "../assets/images/sunrise.jpg"
import hardwork from "../assets/images/hardworklife.jpg"
import agriculture from "../assets/images/agriculture.jpg"
//child import
import ImageCard from "../Imagecard"

//Parent Component
function Gallery(){
   const image = [
    {
      id :1 ,
      imgurl: sunrise ,
      title : "Sunrise" ,
      description : "Let the morning light heal what the night hid. Awake with the world, alive with wonder."
    } ,
    {
    id :2 ,
      imgurl: pottery ,
      title : "Pottery" ,
      description : "Pottery making is the art of shaping, drying, and firing clay into functional or decorative ceramic objects."
    } ,
    {
      id :3 ,
      imgurl: nature ,
      title : "Nature" ,
      description : "If you truly love nature, you will find beauty everywhere.Live in the sunshine,drink the wild air"
    } ,
    {
      id :4 ,
      imgurl: agriculture ,
      title : "Agriculture" ,
      description : " The art and science of cultivating land, raising crops, and rearing livestock."
    } ,
    {
      id :5 ,
      imgurl: farm ,
      title : "Farm House" ,
      description : "The heart of agricultural life, offering a charming, relaxed lifestyle,for and family managing the fields. "
    } ,
    {
      id :6 ,
      imgurl: sculpture ,
      title : "Sculpture" ,
      description : "Independent statues of deities or figures within the sanctum or compound."
    } ,
    {
      id :7 ,
      imgurl: dance ,
      title : "Dance" ,
      description : "Oldest dance from Tamil Nadu, known for rigid poses and expressive storytelling."
    } ,
    {
      id :8 ,
      imgurl: hardwork ,
      title : "Hardwork Life" ,
      description : "hard work is viewed as the cornerstone of success, resilience and personal growth"
    }         
]
return (
  <>
    <div className ="heading"><h1>DYNAMIC IMAGE GALLERY</h1></div>
    <div className="gallery">
    {
    
       image.map (function renderImage (item){
          return (<ImageCard key={item.id} data={item}></ImageCard> ) 
    })
  }
    </div>

     
  </>
)
}

export default Gallery