import type { ComponentType } from "react"

export interface CityItem {
  city: string
  country: string | undefined
  Scene: ComponentType
}
