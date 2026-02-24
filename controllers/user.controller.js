import { readFileUsers, writeFileUsers } from "../utils/user.file.js";

let registerController = (req, res, next) => {
  try {
    let { username, password, confirmPassword, email } = req.body;
    if (!(username && password && confirmPassword && email))
      throw new Error("Qiysidir field bermading");
    if (password !== confirmPassword)
      throw new Error("Passwordlar bir xil emas");
    let users = readFileUsers();
    let id = users.length + 1;

    let user = {
      id,
      username: username,
      password: password,
      email: email,
    };
    users.push(user);
    writeFileUsers(users);
    delete user.password;

    return res.status(200).json({
      status: "Succces",
      message: "User created",
      data: user,
    });
  } catch (error) {
    throw error;
  }
};

let loginController = (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      throw new Error("Username va password majburiy");
    }

    const users = readFileUsers();
    const user = users.find(u => u.username === username);

    if (!user) {
      throw new Error("User topilmadi");
    }

    if (user.password !== password) {
      throw new Error("Parol xato");
    }

    const { password: _, ...safeUser } = user;

    return res.status(200).json({
      status: "Success",
      message: "Login muvaffaqiyatli",
      data: safeUser,
    });

  } catch (error) {
    return res.status(400).json({
      status: "Error",
      message: error.message
    });
  }
};

let getAllUsersController = (req, res, next) => {
  try {
    let users = readFileUsers();
    res.json(users);
  } catch (error) {
    throw error;
  }
};

export { registerController, loginController, getAllUsersController };
