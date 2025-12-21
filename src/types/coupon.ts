// 定義優惠券基本資料型別
export type CouponData = {
  id: string, // POST API沒有，需另外加
  title: string,
  is_enabled: number,
  percent: number,
  due_date: number,
  code: string
}

// 定義分頁資訊型別
export type Pagination = {
  total_pages: number
  current_page: number
  has_pre: boolean
  has_next: boolean
  category: string
}

// 定義建立優惠券參數型別
export type CreateCouponParams = {
  title: string,
  is_enabled: number,
  percent: number,
  due_date: number,
  code: string
}

// 定義編輯優惠券參數型別
// 編輯優惠券需要 id 和 data 物件
export type EditCouponParams = {
  id: string,
  data: {
    title: string,
    is_enabled: number,
    percent: number,
    due_date: number,
    code: string
  }
}

// 定義取得商品列表回應型別
export type GetCouponsResponse = {
  success: boolean
  coupons: CouponData[]
  pagination: Pagination
  messages: unknown[]
}

// 定義新增.編輯.刪除優惠券回應基本型別
type MessageResponse = {
  success: boolean
  message: string
}

// 使用 MessageResponse 定義以下型別
export type CreateCouponResponse = MessageResponse
export type EditCouponResponse = MessageResponse
export type DeleteCouponResponse = MessageResponse
