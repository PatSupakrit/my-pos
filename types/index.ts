export interface Category {
  id: number
  name: string
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: number
  name: string
  price: number
  image?: string
  categoryId: number
  category?: Category
  createdAt: Date
  updatedAt: Date
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Customer {
  id: number
  name: string
  phone?: string
  email?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: number
  orderId: number
  productId: number
  product?: Product
  quantity: number
  price: number
  createdAt: Date
}

export interface Order {
  id: number
  customerId?: number
  customer?: Customer
  subtotal: number
  tax: number
  discount: number
  total: number
  status: string
  orderItems?: OrderItem[]
  createdAt: Date
  updatedAt: Date
}
