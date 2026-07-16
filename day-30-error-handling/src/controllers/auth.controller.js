export async function registerUser(req, res, next) {
  //   try {
  //     throw new Error("encounter an error while registering user");
  //   } catch (err) {
  //     next(err);
  //   }

  // const err =  new Error("Password is too weak")
  // err.status = 400
  // next(err)

  try {
    throw new Error("USer already exists");
  } catch (err) {
    err.status = 409;
    next(err);
    
  }
}
