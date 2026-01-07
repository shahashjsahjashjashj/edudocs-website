export interface Product {
  id: string
  title: string
  fileType: "docx" | "doc" | "pptx" | "ppt" | "pdf"
  price: number
  size: string
  rating: number
  category: string
  pages: number
}

export interface CartItem {
  product: Product
  quantity: number
}
