import UserModel from "../feature/user/user.model.js";

const BasicAuthorizer = (req,res,next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.sendStatus(401).send('Authorization header missing');
    }
    console.log(authHeader);

    const base64Credentials = authHeader.replace('Basic ', '');
    console.log(base64Credentials);
    const credentials = Buffer.from(base64Credentials, 'base64').toString('utf-8');
    console.log(credentials);

    const creds = credentials.split(':');

    const users = UserModel.getAll().find(u => u.email === creds[0] && u.password === creds[1]);
    if (users) {
        next();
    }
    else {
        return res.status(401).send('Invalid credentials');
    }
}

export default BasicAuthorizer;
