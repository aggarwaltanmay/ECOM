// import jwt from 'jsonwebtoken';
// const jwtAuth = (req,res,next) => {
//   const token = req.headers['authorization'];
//   console.log(token);
//   if (!token) {
//     return res.status(401).send('Access Denied');
//   }
//   try{
//     const payload =jwt.verify(token, 'AIb6d35fvJM4O9pXqXQNla2jBCH9kuLz');
//     console.log(payload);
//   } catch (err) {
//     console.log(err);
//     return res.status(401).send('Invalid Token');
//   }
//   next();
// };

// export default jwtAuth;


import jwt from "jsonwebtoken";

const jwtAuth = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).send("Access Denied: No token provided");
  }

  // Expect "Bearer <token>"
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).send("Access Denied: Malformed token");
  }

  try {
    const payload = jwt.verify(token, "AIb6d35fvJM4O9pXqXQNla2jBCH9kuLz");
    console.log("Decoded payload:", payload);
    req.userID = payload.userID;
    next();
  } catch (err) {
    console.error("JWT verify error:", err);
    return res.status(401).send("Invalid Token");
  }
};



// const jwtAuth = (req, res, next) => {
//   const authHeader = req.headers["authorization"];
//   if (!authHeader) {
//     return res.status(401).send("Access Denied: No token provided");
//   }

//   const token = authHeader.split(" ")[1];
//   if (!token) {
//     return res.status(401).send("Access Denied: Malformed token");
//   }

//   try {
//     const payload = jwt.verify(token, "AIb6d35fvJM4O9pXqXQNla2jBCH9kuLz");
//     if (!payload.userID) {
//       return res.status(401).send("Invalid Token: No userID found");
//     }
//     console.log("✅ Decoded payload:", payload);
//     req.userID = payload.userID; // ✅ ensure set
//     next();
//   } catch (err) {
//     console.error("JWT verify error:", err);
//     return res.status(401).send("Invalid Token");
//   }
// };
export default jwtAuth;
