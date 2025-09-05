// middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

/**
 * Authentication middleware factory.
 * If required is true, requests without a valid Bearer token get 401.
 * If required is false, req.user will be null when token is missing/invalid.
 */
function auth(required = true) {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
      if (required) return res.status(401).json({ success: false, message: 'Missing token' });
      req.user = null;
      return next();
    }

    try {
      const payload = jwt.verify(token, JWT_SECRET);
      req.user = { id: payload.sub, role: payload.role };
      return next();
    } catch (err) {
      if (required) {
        return res.status(401).json({ success: false, message: 'Invalid or expired token' });
      }
      req.user = null;
      return next();
    }
  };
}

/**
 * Authorization middleware for role-based access control.
 * Usage: router.get('/path', auth(true), auth.authorize('admin','employer'), handler)
 */
auth.authorize = (...allowedRoles) => {
  return (req, res, next) => {
    // Ensure user was authenticated earlier
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    // If no roles provided, allow any authenticated user
    if (!allowedRoles || allowedRoles.length === 0) {
      return next();
    }

    const userRole = req.user.role;
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ success: false, message: 'Forbidden: insufficient role' });
    }

    return next();
  };
};

/**
 * Gate access until user completed basic info and admin approved the profile.
 * Only enforced for candidates by default; you can pass roles to enforce for specific roles.
 * Usage: router.get('/jobs', auth(true), auth.requireApproved('candidate'), getJobs)
 */
auth.requireApproved = (...rolesToGate) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    // if no roles provided, default to gating candidates only
    const gatedRoles = rolesToGate && rolesToGate.length > 0 ? rolesToGate : ['candidate'];
    if (!gatedRoles.includes(req.user.role)) {
      return next(); // not gated for this role
    }

    // Ensure we have fresh status from DB
    // Fetch minimal fields to check gating
    User.findById(req.user.id).select('hasBasicInfo isApproved').then((u) => {
      if (!u || !u.hasBasicInfo || !u.isApproved) {
        return res.status(403).json({
          success: false,
          message: 'Profile not approved. Complete basic information and wait for admin approval.'
        });
      }
      return next();
    }).catch((err) => next(err));
  };
};

module.exports = auth;