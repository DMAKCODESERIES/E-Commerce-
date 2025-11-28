import './Popular.css'
import data_product from '../Assets/data'
import { Items } from '../Items/Items'
import { useSelector } from 'react-redux'

export const Popular = () => {
  const all_products = useSelector((state) => state.products.list);
  const femaleProducts = all_products
  .filter((p) => p.category_id === 2 )
  .slice(0, 4);
  return (
    <div className='popular'>
        <h1>POPULAR IN WOMEN</h1>
        <hr/>
        <div className='popular-item'>
            {
                femaleProducts.map((item,i)=>{     
                    return <Items key={i} id={item.id} name={item.name} image={item.imageUrl} new_price={item.new_price} old_price={item.old_price}/> 
                })
            }
        </div>
    </div>
  )
}
