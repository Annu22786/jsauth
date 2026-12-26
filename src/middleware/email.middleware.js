
function emailvalidation (req.body.email){
    query('email').notEmpty()
}