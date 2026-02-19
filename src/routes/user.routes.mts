import { sanitize } from "../services/utils.mts";
import { Router } from "express";
import { login, register } from "../services/user.service.mts";
import authorize from "../middleware/authorize.mts";

const router: Router = Router();

router.post('/login', async (req, res, next) => {
    // get the email and password from the body of the request
    const cleanBody = sanitize(req.body);
    const { email, password } = cleanBody;
    console.log("email:", email, "password:", password);

  // call the service function, pass in the email and password.
  // the service function should return a valid user and token  or null for either
    login(email, password).then(({ user, token }) => {
        console.log("user:", user);
      if (!user || !token) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
    
    // forward a 401 error if either is null
   
    // if both values exist, Send back the token and some user info in the response 
    // { token, user: { _id: user._id, email: user.email, name: user.name } }
    res.json({ token, user: { _id: user._id, email: user.email } });
})
});

router.post('/register', async (req, res, next) => {
    // get the email and password from the body of the request
    const cleanBody = sanitize(req.body);
    const { email, password, name } = cleanBody;
    console.log("email:", email, "password:", password, "name:", name);
    // call the service function, pass in the email and password.
    register(email, password, name).then((user) => {
        if (!user) {
            return res.status(400).json({ message: "User registration failed" });
        }
        res.status(201).json({ message: "User registered successfully", user });
    })
});
    
// Protect a route with JWT authentication. Note the authorize middleware! Make sure to import it as well.
router.get('/protected', authorize, (req, res) => {
    console.log("protected results:", res.locals.user);
  res.json({ message: `Hello, ${res.locals.user.email}!` });
});

export default router;