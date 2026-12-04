export interface NavigationItem {
  label: string
  path: string
  permission?: string
  children?: NavigationItem[]
}

export interface RouteMetadata {
  title: string
}
