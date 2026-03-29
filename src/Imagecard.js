//child component
function ImageCard(props){
  return (
    <div className="card">
      <img src={props.data.imgurl} alt={props.data.imgurl}></img>
      <h2>{props.data.title}</h2>
      <p>{props.data.description}</p>
    </div>
  )

}
export default ImageCard