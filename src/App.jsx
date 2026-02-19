import { useMemo, useState } from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'
import ProductList from './components/ProductList'

const initialProducts = [
  { id: 1, name: 'Laptop', price: 'ksh100000', inStock: true },
  { id: 2, name: 'Phone', price: 'ksh69900', inStock: false },
  { id: 3, name: 'Tablet', price: 'ksh49900', inStock: true },
]

function App() {
  // Keep the product list in state so items can be removed from the dashboard.
  const [products, setProducts] = useState(initialProducts)
  const [showInStockOnly, setShowInStockOnly] = useState(false)

  // Toggle between all products and only products that are currently in stock.
  const filteredProducts = useMemo(() => {
    if (!showInStockOnly) {
      return products
    }

    return products.filter((product) => product.inStock)
  }, [showInStockOnly])

  // Remove one product card by id when the "Remove" button is clicked.
  const handleRemoveProduct = (id) => {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id),
    )
  }

  return (
    <>
      <Box sx={{ maxWidth: 900, margin: '0 auto', padding: 3 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          sx={{ marginBottom: 3 }}
        >
          <Typography variant="h4" component="h1">Product Dashboard</Typography>

          <Button
            variant={showInStockOnly ? 'contained' : 'outlined'}
            onClick={() => setShowInStockOnly((current) => !current)}
          >
            {showInStockOnly ? 'Show All Products' : 'Show In-Stock Only'}
          </Button>
        </Stack>

        <ProductList products={filteredProducts} onRemoveProduct={handleRemoveProduct} />
      </Box>
    </>
  )
}

export default App
