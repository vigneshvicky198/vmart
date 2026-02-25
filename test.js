

export default function test (){
     const product = [
    {
        name: "Product 1",
        image: ["image1.jpg", "image2.jpg"],
        category: ["category1", "category2"],
    },
    {
        name: "Product 2",
        image: ["image3.jpg", "image4.jpg"],
        category: ["category3", "category4"],
     }    
     ]
  return(
    <div>
        {product.map((item, index) => (
            <div key={index}>
                <h2>{item.name}</h2>         
                <p>Images: {item.image.join(", ")}</p>
                <p>Categories: {item.category.join(", ")}</p>
            </div>
        ))}
    </div>
  )
}

