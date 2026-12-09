const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
        .catch((err) => next(err))
    }
}

export {asyncHandler}









// const asyncHandler = (fn) => async(req, res, next) => {
//     try {
//         await fn(req, res, next)
//     } catch (error){
//         res.status(error.code || 500).json({ // remember error in object here
//             success : false,
//             message : error.message
//         })

//     }
// }

// MULTIPLE LEVEL FUNCTION
// const asyncHandler = (func) => {}
// const asyncHandler = (func) => {() => {}}
// const asyncHandler = (fn) => () => {}