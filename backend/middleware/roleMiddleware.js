import React from 'react'

const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    
    if(!allowedRoles.includes(req.user.role)){
    next();
  };
}
}

export default roleMiddleware;