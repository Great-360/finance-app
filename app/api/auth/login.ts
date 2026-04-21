import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


const users = [
    {
        email: "test@example.com",
        password: "$2b$10$..."
    }
];

export default async function login(req: any, res: any) {
    const {email, password} = await req.body;

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.status(401).json({ message: "User not found"});
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {     
        return res.status(401).json({ message: "Invalid password"});
    }

    const  token = jwt.sign({email: user.email},
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
    return res.status(200).json({token})
    
}