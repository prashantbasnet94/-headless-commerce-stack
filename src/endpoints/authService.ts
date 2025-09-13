import { Endpoint, PayloadRequest } from 'payload'

export const authorizationEndpoint: Endpoint = {
  path: '/auth/check',
  method: 'post',
  handler: async (req: PayloadRequest): Promise<Response> => {
    try {
      const { userId, resource, action = 'read' } = req.json || req.body || {}
      
      if (!userId || !resource) {
        return Response.json({ error: 'Missing userId or resource' }, { status: 400 })
      }

      // TODO: Implement GraphAuthorizationService
      // const authService = new GraphAuthorizationService()
      // const hasAccess = await authService.checkPermission(userId, resource, action)
      
      // Temporary implementation - check user permissions
      const userPermissions = await req.payload.find({
        collection: 'users',
        where: { id: { equals: userId } }
      })
      
      const hasAccess = userPermissions.docs.length > 0
      
      return Response.json({ 
        authorized: hasAccess,
        userId,
        resource,
        action
      })
      
    } catch (error) {
      return Response.json({ error: 'Authorization check failed' }, { status: 500 })
    }
  },
}
