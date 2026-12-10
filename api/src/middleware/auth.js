const jwt = require("jsonwebtoken");
const { AppError } = require("../errors");

function authenticate(jwtSecret) {
  return (req, res, next) => {
    const header = req.get("authorization") || "";
    const [scheme, token] = header.split(" ");

    if (scheme !== "Bearer" || !token) {
      return next(
        new AppError(401, "UNAUTHENTICATED", "Autenticação necessária.")
      );
    }

    try {
      const payload = jwt.verify(token, jwtSecret);
      req.user = {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        role: payload.role,
      };
      return next();
    } catch (error) {
      if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
        return next(new AppError(401, "INVALID_TOKEN", "Token inválido ou expirado."));
      }
      return next(error);
    }
  };
}

function requireAdmin(req, res, next) {
  if (req.user.role !== "ADMIN") {
    return next(new AppError(403, "FORBIDDEN", "Acesso restrito a administradores."));
  }
  return next();
}

module.exports = { authenticate, requireAdmin };
