import React from 'react'
import { useParams } from 'react-router'
import all_product from '../Utils/all_product';
import Breadcrum from './Breadcrum';
import Description from './Description';
import ProductDisplay from './ProductDisplay';

const SingleProduct = () => {
  const {productId} = useParams();
  const product = all_product.find((e) => e.id === Number(productId))

  return (
    <div className='max-w-7xl mx-auto mb-32 mt-14'>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
      <Description />
    </div>
  )
}

export default SingleProduct