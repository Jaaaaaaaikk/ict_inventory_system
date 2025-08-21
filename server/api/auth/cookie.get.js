import { getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'access_token')

  if (!token) {
    return { authenticated: false, user: null }
  }

  try {

    const payload = jwt.verify(token, process.env.JWT_SECRET)
    console.log('Decoded JWT payload:', payload) 
    return {
      authenticated: true,
      user: {
        id: payload.user_id,
        first_name: payload.user_first_name,
        role_name: payload.user_role,
      },
    }
  } catch (err) {
    console.error('JWT verification failed:', err.message)
    return { authenticated: false, user: null }
  }
})
