export interface ThrottleConfigInterface {
  throttlers: { ttl: number; limit: number; blockDuration: number }[];
}
