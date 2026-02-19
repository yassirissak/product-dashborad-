import { Stack, Typography } from '@mui/material'
import ProductCard from './ProductCard'

function ProductList({ products, onRemoveProduct }) {
  // Show a message if nothing is left after  the filtering orremoving.
  if (products.length === 0) {
    return (
      <Typography variant="body1" role="status">
        No products available right now.
      </Typography>
    )
  }

  const hasInStockItems = products.some((product) => product.inStock)

  return (
    <>
      {/* Extra state message for the "all out of stock" scenario. */}
      {!hasInStockItems && (
        <Typography variant="body1" role="alert" sx={{ marginBottom: 2 }}>
          No products are currently in stock.
        </Typography>
      )}

      <Stack spacing={2} key={products.map((product) => product.id).join('-')}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onRemove={() => onRemoveProduct(product.id)}
          />
        ))}
      </Stack>
    </>
  )
}

export default ProductList
